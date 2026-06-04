import type { AnkiCard } from "@/core/models/AnkiCard";
import type { FlashcardPublisher } from "@/core/ports/FlashcardPublisher";
import {
  buildStoredAudioEntries,
  parseStoredAudioConfigFromEnv,
  type StoredAudioConfig,
} from "@/infrastructure/anki/AnkiStoredAudio";

interface AnkiConnectResponse {
  error: string | null;
  result: unknown;
}

export interface AnkiConnectConfig {
  endpoint?: string;
  deckName?: string;
  modelName?: string;
  fieldFront?: string;
  fieldBack?: string;
  storedAudio?: StoredAudioConfig;
}

export class AnkiConnectAdapter implements FlashcardPublisher {
  private readonly endpoint: string;
  private readonly deckName: string;
  private readonly modelName: string;
  private readonly fieldFront: string;
  private readonly fieldBack: string;
  private readonly storedAudio: StoredAudioConfig;

  constructor(config: AnkiConnectConfig = {}) {
    this.endpoint = config.endpoint ?? "http://127.0.0.1:8765";
    this.deckName = config.deckName ?? "English::Daily";
    this.modelName = config.modelName ?? "Basic";
    this.fieldFront = config.fieldFront ?? "Front";
    this.fieldBack = config.fieldBack ?? "Back";
    this.storedAudio = config.storedAudio ?? parseStoredAudioConfigFromEnv(process.env);
  }

  async publish(card: AnkiCard): Promise<void> {
    await this.invoke("createDeck", { deck: this.deckName });

    const fields: Record<string, string> = {
      [this.fieldFront]: card.frontText,
      [this.fieldBack]: card.backTranslation,
    };

    const audio = buildStoredAudioEntries(card, this.fieldFront, this.storedAudio);

    const note: Record<string, unknown> = {
      deckName: this.deckName,
      modelName: this.modelName,
      fields,
      tags: card.tags?.length ? card.tags : ["anki-automation"],
      options: { allowDuplicate: false },
    };

    if (audio.length > 0) {
      note.audio = audio;
    }

    await this.invoke("addNote", { note });
  }

  private async invoke(action: string, params: Record<string, unknown>): Promise<unknown> {
    const response = await fetch(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, version: 6, params }),
    });

    if (!response.ok) {
      throw new Error(`AnkiConnect HTTP error: ${response.status}`);
    }

    const data = (await response.json()) as AnkiConnectResponse;
    if (data.error) {
      throw new Error(`AnkiConnect error: ${data.error}`);
    }

    return data.result;
  }
}
