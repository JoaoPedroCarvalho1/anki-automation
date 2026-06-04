import type { AnkiCard } from "@/core/models/AnkiCard";
import type { EnglishLevel } from "@/core/models/EnglishLevel";
import type { CardGenerationFacade } from "@/core/facades/CardGenerationFacade";

export interface GenerateCardsCommandPayload {
  prompt: string;
  amount: number;
  level: EnglishLevel;
}

export class GenerateCardsCommand {
  constructor(
    private readonly facade: CardGenerationFacade,
    private readonly payload: GenerateCardsCommandPayload,
  ) {}

  async execute(): Promise<AnkiCard[]> {
    return this.facade.generateCards(
      this.payload.prompt,
      this.payload.amount,
      this.payload.level,
    );
  }
}

export class SyncCardsToAnkiCommand {
  constructor(
    private readonly facade: CardGenerationFacade,
    private readonly cards: AnkiCard[],
  ) {}

  async execute(): Promise<void> {
    await this.facade.syncCardsToAnki(this.cards);
  }
}

export class GenerateNightlyCardsCommand {
  constructor(
    private readonly facade: CardGenerationFacade,
    private readonly payload: GenerateCardsCommandPayload,
  ) {}

  async execute(): Promise<void> {
    await this.facade.processDailyCards(
      this.payload.prompt,
      this.payload.amount,
      this.payload.level,
    );
  }
}
