import { NextResponse } from "next/server";
import { GenerateCardsCommand } from "@/core/commands/GenerateCardsCommand";
import {
  DEFAULT_ENGLISH_LEVEL,
  parseEnglishLevel,
} from "@/core/models/EnglishLevel";
import { createCardGenerationFacade } from "@/infrastructure/container";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      prompt?: string;
      amount?: number;
      level?: string;
    };
    const prompt = body.prompt?.trim();
    const amount = Math.min(Math.max(body.amount ?? 1, 1), 10);
    const level = parseEnglishLevel(body.level) ?? DEFAULT_ENGLISH_LEVEL;

    if (!prompt) {
      return NextResponse.json({ error: "Prompt é obrigatório" }, { status: 400 });
    }

    const facade = createCardGenerationFacade();
    const command = new GenerateCardsCommand(facade, { prompt, amount, level });
    const cards = await command.execute();

    return NextResponse.json({ cards });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao gerar cards";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
