import { describe, expect, it } from "vitest";
import { GenerateCardsCommand } from "@/core/commands/GenerateCardsCommand";
import { CardGenerationFacade } from "@/core/facades/CardGenerationFacade";
import {
  MockAnkiAdapter,
  MockGeminiStrategy,
  MockTranslationService,
} from "@/tests/mocks/testDoubles";

describe("GenerateCardsCommand", () => {
  it("Given a facade, When execute is called, Then delegates to generateCards", async () => {
    const facade = new CardGenerationFacade(
      new MockGeminiStrategy(["Daily phrase"]),
      new MockTranslationService(),
      new MockAnkiAdapter(),
    );
    const command = new GenerateCardsCommand(facade, {
      prompt: "daily",
      amount: 1,
      level: "B1",
    });

    const cards = await command.execute();

    expect(cards).toHaveLength(1);
    expect(cards[0].frontText).toBe("Daily phrase");
  });
});
