export const ENGLISH_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

export type EnglishLevel = (typeof ENGLISH_LEVELS)[number];

export const DEFAULT_ENGLISH_LEVEL: EnglishLevel = "B1";

export function isEnglishLevel(value: string): value is EnglishLevel {
  return (ENGLISH_LEVELS as readonly string[]).includes(value);
}

export function parseEnglishLevel(value: unknown): EnglishLevel | null {
  if (typeof value === "string" && isEnglishLevel(value)) {
    return value;
  }
  return null;
}

export const ENGLISH_LEVEL_LABELS: Record<EnglishLevel, string> = {
  A1: "A1 — Iniciante",
  A2: "A2 — Elementar",
  B1: "B1 — Intermediário",
  B2: "B2 — Intermediário superior",
  C1: "C1 — Avançado",
  C2: "C2 — Proficiente",
};

const LEVEL_PROMPT_GUIDANCE: Record<EnglishLevel, string> = {
  A1: "CEFR A1 (beginner): very short phrases (3–8 words), present tense, basic everyday vocabulary only, no idioms.",
  A2: "CEFR A2 (elementary): simple sentences, common daily situations, basic past/future where natural, limited subordinate clauses.",
  B1: "CEFR B1 (intermediate): clear connected sentences, familiar topics, some compound sentences, moderate vocabulary.",
  B2: "CEFR B2 (upper-intermediate): varied structures, less common vocabulary, natural phrasing for educated speakers.",
  C1: "CEFR C1 (advanced): nuanced meaning, idiomatic expressions, complex grammar where appropriate.",
  C2: "CEFR C2 (proficient): near-native sophistication, precise word choice, subtle register and style.",
};

export function getLevelPromptGuidance(level: EnglishLevel): string {
  return LEVEL_PROMPT_GUIDANCE[level];
}

export function englishLevelTag(level: EnglishLevel): string {
  return `english-${level.toLowerCase()}`;
}
