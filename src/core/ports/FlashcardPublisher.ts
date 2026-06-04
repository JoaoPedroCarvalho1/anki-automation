import type { AnkiCard } from "@/core/models/AnkiCard";

export interface FlashcardPublisher {
  publish(card: AnkiCard): Promise<void>;
}
