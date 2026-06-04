import { describe, expect, it } from "vitest";
import { CardGenerationFacade } from "@/core/facades/CardGenerationFacade";
import {
  MockAnkiAdapter,
  MockGeminiStrategy,
  MockTranslationService,
} from "@/tests/mocks/testDoubles";

describe("CardGenerationFacade", () => {
  it("Given mocked Gemini and Anki, When processDailyCards runs, Then publishes built cards", async () => {
    const mockGeminiStrategy = new MockGeminiStrategy(["Travel phrase"]);
    const mockAnkiAdapter = new MockAnkiAdapter();
    const facade = new CardGenerationFacade(
      mockGeminiStrategy,
      new MockTranslationService({ "Travel phrase": "Frase de viagem" }),
      mockAnkiAdapter,
    );

    await facade.processDailyCards("travel", 1, "B1");

    const published = mockAnkiAdapter.getPublishedCards();
    expect(published).toHaveLength(1);
    expect(published[0].frontText).toBe("Travel phrase");
    expect(published[0].backTranslation).toBe("Frase de viagem");
  });

  it("Given prompt and amount, When generateCards runs, Then returns cards without publishing", async () => {
    const facade = new CardGenerationFacade(
      new MockGeminiStrategy(["Hello", "Goodbye"]),
      new MockTranslationService(),
      new MockAnkiAdapter(),
    );

    const cards = await facade.generateCards("greetings", 2, "B2");

    expect(cards).toHaveLength(2);
    expect(cards[0].frontText).toBe("Hello");
  });

  it("Given level A1, When generateCards runs, Then strategy receives A1 and cards have level tags", async () => {
    const mockGeminiStrategy = new MockGeminiStrategy(["I am fine"]);
    const facade = new CardGenerationFacade(
      mockGeminiStrategy,
      new MockTranslationService(),
      new MockAnkiAdapter(),
    );

    const cards = await facade.generateCards("greetings", 1, "A1");

    expect(mockGeminiStrategy.lastGenerateArgs?.level).toBe("A1");
    expect(cards[0].tags).toEqual(["english-a1", "anki-automation"]);
  });
});
