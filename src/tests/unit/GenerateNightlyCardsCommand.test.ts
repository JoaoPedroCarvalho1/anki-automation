import { describe, expect, it } from "vitest";
import { GenerateNightlyCardsCommand } from "@/core/commands/GenerateCardsCommand";
import { CardGenerationFacade } from "@/core/facades/CardGenerationFacade";
import {
  MockAnkiAdapter,
  MockGeminiStrategy,
  MockTranslationService,
} from "@/tests/mocks/testDoubles";

describe("GenerateNightlyCardsCommand", () => {
  it("Given facade, When nightly command runs, Then publishes without returning cards", async () => {
    const mockAnki = new MockAnkiAdapter();
    const facade = new CardGenerationFacade(
      new MockGeminiStrategy(["Nightly"]),
      new MockTranslationService(),
      mockAnki,
    );

    await new GenerateNightlyCardsCommand(facade, {
      prompt: "night",
      amount: 1,
      level: "B1",
    }).execute();

    expect(mockAnki.getPublishedCards()).toHaveLength(1);
  });
});
