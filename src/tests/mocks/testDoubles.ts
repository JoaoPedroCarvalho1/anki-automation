import type { AnkiCard } from "@/core/models/AnkiCard";
import type { AudioService } from "@/core/ports/AudioService";
import type { FlashcardPublisher } from "@/core/ports/FlashcardPublisher";
import type { TranslationService } from "@/core/ports/TranslationService";
import type { EnglishLevel } from "@/core/models/EnglishLevel";
import type { PhraseGenerationStrategy } from "@/core/strategies/PhraseGenerationStrategy";

export class MockGeminiStrategy implements PhraseGenerationStrategy {
  lastGenerateArgs?: { prompt: string; amount: number; level: EnglishLevel };

  constructor(private readonly phrases: string[]) {}

  async generate(prompt: string, amount: number, level: EnglishLevel): Promise<string[]> {
    this.lastGenerateArgs = { prompt, amount, level };
    return this.phrases.slice(0, amount);
  }
}

export class MockTranslationService implements TranslationService {
  constructor(private readonly map: Record<string, string> = {}) {}

  async translateToPortuguese(englishPhrase: string): Promise<string> {
    return this.map[englishPhrase] ?? `Tradução de: ${englishPhrase}`;
  }
}

export class MockAudioService implements AudioService {
  async synthesizePortuguese(): Promise<string | undefined> {
    return "YXVkaW8tbW9jaw==";
  }
}

export class MockAnkiAdapter implements FlashcardPublisher {
  private published: AnkiCard[] = [];

  async publish(card: AnkiCard): Promise<void> {
    this.published.push(card);
  }

  getPublishedCards(): AnkiCard[] {
    return this.published;
  }
}
