import { describe, expect, it } from "vitest";
import { AnkiCardBuilder } from "@/core/builders/AnkiCardBuilder";

describe("AnkiCardBuilder", () => {
  it("Given valid front and back, When build is called, Then returns a complete card", () => {
    const card = new AnkiCardBuilder()
      .setFrontText("Travel phrase")
      .setBackTranslation("Frase de viagem")
      .setAudio("base64audio")
      .build();

    expect(card.frontText).toBe("Travel phrase");
    expect(card.backTranslation).toBe("Frase de viagem");
    expect(card.audioBase64).toBe("base64audio");
  });

  it("Given missing front text, When build is called, Then throws", () => {
    expect(() => new AnkiCardBuilder().setBackTranslation("x").build()).toThrow(
      "Front text is required",
    );
  });
});
