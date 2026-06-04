import { createHash } from "node:crypto";

export interface StoredAudioConfig {
  enabled: boolean;
  frontLang: string;
}

export function parseStoredAudioConfigFromEnv(
  env: Record<string, string | undefined>,
): StoredAudioConfig {
  return {
    enabled: env.ANKI_TTS_ENABLED === "true",
    frontLang: env.ANKI_TTS_FRONT_VOICE ?? "en",
  };
}

/** Filename style similar to AwesomeTTS batch: `46 which in those.mp3` */
export function buildSoundFilename(text: string): string {
  const normalized = text.trim().replace(/\s+/g, " ");
  const prefix = (
    parseInt(createHash("md5").update(normalized).digest("hex").slice(0, 4), 16) % 100
  ).toString();
  const label = truncateForSoundFilename(normalized) || "audio";
  return `${prefix} ${label}.mp3`;
}

export function truncateForSoundFilename(text: string, maxLen = 18): string {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim();
}

export function buildGoogleTranslateTtsUrl(text: string, lang: string): string {
  const params = new URLSearchParams({
    ie: "UTF-8",
    client: "tw-ob",
    tl: lang,
    q: text.trim(),
  });
  return `https://translate.googleapis.com/translate_tts?${params.toString()}`;
}

export function buildSoundTag(filename: string): string {
  return `[sound:${filename}]`;
}

/** Field value after AnkiConnect embeds audio (text + sound tag). */
export function formatFieldWithStoredAudio(text: string, filename: string): string {
  return `${text}${buildSoundTag(filename)}`;
}

export interface AnkiConnectAudioEntry {
  url: string;
  filename: string;
  fields: string[];
}

export function buildStoredAudioEntries(
  card: { frontText: string },
  fieldFront: string,
  config: StoredAudioConfig,
): AnkiConnectAudioEntry[] {
  if (!config.enabled) return [];

  const frontFilename = buildSoundFilename(card.frontText);

  return [
    {
      url: buildGoogleTranslateTtsUrl(card.frontText, config.frontLang),
      filename: frontFilename,
      fields: [fieldFront],
    },
  ];
}
