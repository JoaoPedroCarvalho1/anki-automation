import { CardGenerationFacade } from "@/core/facades/CardGenerationFacade";
import {
  AnkiConnectAdapter,
  type AnkiConnectConfig,
} from "@/infrastructure/adapters/AnkiConnectAdapter";
import { GeminiAdapter } from "@/infrastructure/adapters/GeminiAdapter";
import { parseStoredAudioConfigFromEnv } from "@/infrastructure/anki/AnkiStoredAudio";

export function createCardGenerationFacade(): CardGenerationFacade {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const gemini = new GeminiAdapter(apiKey);
  const ankiConfig: AnkiConnectConfig = {
    endpoint: process.env.ANKI_CONNECT_URL,
    deckName: process.env.ANKI_DECK_NAME,
    modelName: process.env.ANKI_MODEL_NAME,
    fieldFront: process.env.ANKI_FIELD_FRONT,
    fieldBack: process.env.ANKI_FIELD_BACK,
    storedAudio: parseStoredAudioConfigFromEnv(process.env),
  };

  return new CardGenerationFacade(gemini, gemini, new AnkiConnectAdapter(ankiConfig));
}
