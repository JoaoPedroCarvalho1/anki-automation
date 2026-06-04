import type { AnkiCard } from "@/core/models/AnkiCard";

export class AnkiCardBuilder {
  private frontText = "";
  private backTranslation = "";
  private audioBase64?: string;
  private tags: string[] = [];

  setFrontText(text: string): this {
    this.frontText = text;
    return this;
  }

  setBackTranslation(translation: string): this {
    this.backTranslation = translation;
    return this;
  }

  setAudio(audioBase64: string): this {
    this.audioBase64 = audioBase64;
    return this;
  }

  setTags(tags: string[]): this {
    this.tags = tags;
    return this;
  }

  build(): AnkiCard {
    if (!this.frontText.trim()) {
      throw new Error("Front text is required to build an Anki card");
    }
    if (!this.backTranslation.trim()) {
      throw new Error("Back translation is required to build an Anki card");
    }

    return {
      frontText: this.frontText,
      backTranslation: this.backTranslation,
      audioBase64: this.audioBase64,
      tags: this.tags.length > 0 ? this.tags : undefined,
    };
  }
}
