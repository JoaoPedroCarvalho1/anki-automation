import { describe, expect, it, vi } from "vitest";
import { GeminiAdapter } from "@/infrastructure/adapters/GeminiAdapter";

const mockGenerateContent = vi.fn();

vi.mock("@google/genai", () => ({
  GoogleGenAI: vi.fn().mockImplementation(() => ({
    models: {
      generateContent: mockGenerateContent,
      list: vi.fn(),
    },
  })),
}));

describe("GeminiAdapter", () => {
  it("Given JSON phrase array, When generate runs, Then returns phrases", async () => {
    mockGenerateContent.mockResolvedValueOnce({
      text: '["Travel phrase", "Airport phrase"]',
    });

    const adapter = new GeminiAdapter("test-key", "gemini-2.5-flash");
    const phrases = await adapter.generate("travel", 2, "A2");

    expect(phrases).toEqual(["Travel phrase", "Airport phrase"]);
    expect(mockGenerateContent).toHaveBeenCalledWith({
      model: "gemini-2.5-flash",
      contents: expect.stringMatching(/travel.*A2|A2.*travel/s),
    });
  });

  it("Given English text, When translate runs, Then returns Portuguese", async () => {
    mockGenerateContent.mockResolvedValueOnce({
      text: "Frase de viagem",
    });

    const adapter = new GeminiAdapter("test-key", "gemini-2.5-flash");
    const translation = await adapter.translateToPortuguese("Travel phrase");

    expect(translation).toBe("Frase de viagem");
  });
});
