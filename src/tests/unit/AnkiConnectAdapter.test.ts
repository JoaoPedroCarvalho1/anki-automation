import { afterEach, describe, expect, it, vi } from "vitest";
import { AnkiConnectAdapter } from "@/infrastructure/adapters/AnkiConnectAdapter";

describe("AnkiConnectAdapter", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("Given AnkiConnect succeeds, When publish is called, Then invokes createDeck and addNote", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ error: null, result: 1 }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const adapter = new AnkiConnectAdapter({
      deckName: "TestDeck",
      modelName: "Basic",
    });

    await adapter.publish({
      frontText: "Hello",
      backTranslation: "Olá",
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const addNoteBody = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(addNoteBody.action).toBe("addNote");
    expect(addNoteBody.params.note.fields.Front).toBe("Hello");
  });

  it("Given stored audio enabled, When publish runs, Then addNote includes audio for Front only", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ error: null, result: 1 }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const adapter = new AnkiConnectAdapter({
      deckName: "TestDeck",
      modelName: "Basic",
      storedAudio: { enabled: true, frontLang: "en" },
    });

    await adapter.publish({
      frontText: "Hello",
      backTranslation: "Olá",
    });

    const addNoteBody = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(addNoteBody.params.note.fields.Front).toBe("Hello");
    expect(addNoteBody.params.note.fields.Back).toBe("Olá");
    expect(addNoteBody.params.note.audio).toHaveLength(1);
    expect(addNoteBody.params.note.audio[0]).toMatchObject({
      fields: ["Front"],
      filename: expect.stringMatching(/\.mp3$/),
    });
    expect(addNoteBody.params.note.audio[0].url).toContain("tl=en");
  });

  it("Given AnkiConnect returns error, When publish is called, Then throws", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ error: "deck not found", result: null }),
      }),
    );

    const adapter = new AnkiConnectAdapter();
    await expect(
      adapter.publish({ frontText: "Hi", backTranslation: "Oi" }),
    ).rejects.toThrow("deck not found");
  });
});
