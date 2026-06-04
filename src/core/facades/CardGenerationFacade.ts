import { AnkiCardBuilder } from "@/core/builders/AnkiCardBuilder";
import type { AnkiCard } from "@/core/models/AnkiCard";
import { englishLevelTag, type EnglishLevel } from "@/core/models/EnglishLevel";
import type { FlashcardPublisher } from "@/core/ports/FlashcardPublisher";
import type { TranslationService } from "@/core/ports/TranslationService";
import type { PhraseGenerationStrategy } from "@/core/strategies/PhraseGenerationStrategy";

export class CardGenerationFacade {
  constructor(
    private readonly phraseGenerator: PhraseGenerationStrategy,
    private readonly translator: TranslationService,
    private readonly ankiPublisher: FlashcardPublisher,
  ) {}

  async generateCards(
    prompt: string,
    amount: number,
    level: EnglishLevel,
  ): Promise<AnkiCard[]> {
    const phrases = await this.phraseGenerator.generate(prompt, amount, level);
    const cards: AnkiCard[] = [];

    for (const phrase of phrases) {
      const translation = await this.translator.translateToPortuguese(phrase);

      cards.push(
        new AnkiCardBuilder()
          .setFrontText(phrase)
          .setBackTranslation(translation)
          .setTags([englishLevelTag(level), "anki-automation"])
          .build(),
      );
    }

    return cards;
  }

  async processDailyCards(
    prompt: string,
    amount: number,
    level: EnglishLevel,
  ): Promise<void> {
    const cards = await this.generateCards(prompt, amount, level);
    for (const card of cards) {
      await this.ankiPublisher.publish(card);
    }
  }

  async syncCardsToAnki(cards: AnkiCard[]): Promise<void> {
    for (const card of cards) {
      await this.ankiPublisher.publish(card);
    }
  }
}
