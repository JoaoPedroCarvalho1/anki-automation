import { NextResponse } from "next/server";
import { SyncCardsToAnkiCommand } from "@/core/commands/GenerateCardsCommand";
import type { AnkiCard } from "@/core/models/AnkiCard";
import { createCardGenerationFacade } from "@/infrastructure/container";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { cards?: AnkiCard[] };
    const cards = body.cards ?? [];

    if (cards.length === 0) {
      return NextResponse.json({ error: "Nenhum card para sincronizar" }, { status: 400 });
    }

    const facade = createCardGenerationFacade();
    await new SyncCardsToAnkiCommand(facade, cards).execute();

    return NextResponse.json({ synced: cards.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao sincronizar com Anki";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
