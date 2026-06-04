import type { EnglishLevel } from "@/core/models/EnglishLevel";

export interface PhraseGenerationStrategy {
  generate(prompt: string, amount: number, level: EnglishLevel): Promise<string[]>;
}
