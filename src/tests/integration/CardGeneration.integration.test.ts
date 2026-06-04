import { describe, expect, it } from "vitest";
import { SyncCardsToAnkiCommand } from "@/core/commands/GenerateCardsCommand";
import { CardGenerationFacade } from "@/core/facades/CardGenerationFacade";
import {
  MockAnkiAdapter,
  MockGeminiStrategy,
  MockTranslationService,
} from "@/tests/mocks/testDoubles";

describe("Card generation integration", () => {
  it("Given generated cards, When sync command runs, Then all cards are published to Anki", async () => {
    const mockAnki = new MockAnkiAdapter();
    const facade = new CardGenerationFacade(
      new MockGeminiStrategy(["Phrase A", "Phrase B"]),
      new MockTranslationService(),
      mockAnki,
    );

    const cards = await facade.generateCards("work", 2, "B1");
    await new SyncCardsToAnkiCommand(facade, cards).execute();

    expect(mockAnki.getPublishedCards()).toHaveLength(2);
  });
});
