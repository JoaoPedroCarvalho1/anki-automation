import { GoogleGenAI } from "@google/genai";
import type { TranslationService } from "@/core/ports/TranslationService";
import {
  getLevelPromptGuidance,
  type EnglishLevel,
} from "@/core/models/EnglishLevel";
import type { PhraseGenerationStrategy } from "@/core/strategies/PhraseGenerationStrategy";

const PREFERRED_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash-lite",
] as const;

function normalizeModelId(name: string): string {
  return name.replace(/^models\//, "");
}

function supportsGenerateContent(model: { supportedActions?: string[] }): boolean {
  return model.supportedActions?.includes("generateContent") ?? false;
}

export async function resolveGenerateContentModel(
  client: GoogleGenAI,
  explicitModel?: string,
): Promise<string> {
  if (explicitModel?.trim()) {
    return explicitModel.trim();
  }

  const pager = await client.models.list();
  const available: string[] = [];

  for await (const model of pager) {
    if (model.name && supportsGenerateContent(model)) {
      available.push(normalizeModelId(model.name));
    }
  }

  for (const preferred of PREFERRED_MODELS) {
    if (available.includes(preferred)) {
      return preferred;
    }
  }

  const fallback = available[0];
  if (!fallback) {
    throw new Error("No Gemini model with generateContent support found");
  }

  return fallback;
}

export class GeminiAdapter implements PhraseGenerationStrategy, TranslationService {
  private readonly client: GoogleGenAI;
  private readonly explicitModel?: string;
  private modelId: string | null = null;
  private modelPromise: Promise<string> | null = null;

  constructor(apiKey: string, modelId?: string) {
    this.client = new GoogleGenAI({ apiKey });
    this.explicitModel = modelId ?? process.env.GEMINI_MODEL;
  }

  private async getModelId(): Promise<string> {
    if (this.modelId) return this.modelId;

    if (!this.modelPromise) {
      this.modelPromise = resolveGenerateContentModel(this.client, this.explicitModel).then(
        (id) => {
          this.modelId = id;
          return id;
        },
      );
    }

    return this.modelPromise;
  }

  private async runPrompt(prompt: string): Promise<string> {
    console.log("Running prompt:", prompt);
    const model = await this.getModelId();
    const response = await this.client.models.generateContent({
      model,
      contents: prompt,
    });

    const text = response.text?.trim();
    if (!text) {
      throw new Error("Gemini returned an empty response");
    }

    return text;
  }

  async generate(prompt: string, amount: number, level: EnglishLevel): Promise<string[]> {
    const text = await this.runPrompt(
      `Generate exactly ${amount} English phrases for language learning flashcards. ` +
        `Proficiency level: ${level}. ${getLevelPromptGuidance(level)} ` +
        `All phrases must strictly match this level. ` +
        `Context/theme: ${prompt}. ` +
        `Return ONLY a JSON array of strings, no markdown.`,
    );

    const cleaned = text.replace(/^```json\s*/i, "").replace(/```\s*$/i, "");
    const parsed = JSON.parse(cleaned) as unknown;

    if (!Array.isArray(parsed)) {
      throw new Error("Gemini did not return a valid phrase array");
    }

    return parsed.map(String).slice(0, amount);
  }

  async translateToPortuguese(englishPhrase: string): Promise<string> {
    return this.runPrompt(
      `Translate to Brazilian Portuguese. Return ONLY the translation, no quotes:\n${englishPhrase}`,
    );
  }
}
