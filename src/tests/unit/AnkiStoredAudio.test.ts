import { describe, expect, it } from "vitest";
import {
  buildSoundFilename,
  buildSoundTag,
  buildGoogleTranslateTtsUrl,
  formatFieldWithStoredAudio,
  truncateForSoundFilename,
} from "@/infrastructure/anki/AnkiStoredAudio";

describe("AnkiStoredAudio", () => {
  it("Given long text, When building filename, Then truncates like AwesomeTTS", () => {
    expect(truncateForSoundFilename("which in those days was a lot of money")).toBe(
      "which in those",
    );
    const filename = buildSoundFilename("which in those days was a lot of money");
    expect(filename).toMatch(/^\d{1,2} which in those\.mp3$/);
  });

  it("Given text and filename, When formatting field, Then appends sound tag", () => {
    expect(
      formatFieldWithStoredAudio(
        "which in those days was a lot of money.",
        "46 which in those.mp3",
      ),
    ).toBe("which in those days was a lot of money.[sound:46 which in those.mp3]");
  });

  it("Given English text, When building TTS url, Then uses Google translate TTS", () => {
    const url = buildGoogleTranslateTtsUrl("Hello", "en");
    expect(url).toContain("translate.googleapis.com");
    expect(url).toContain("tl=en");
    expect(url).toContain("Hello");
  });

  it("Given filename, When building sound tag, Then uses Anki format", () => {
    expect(buildSoundTag("46 which in those.mp3")).toBe("[sound:46 which in those.mp3]");
  });
});
