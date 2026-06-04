"use client";

import { useState } from "react";
import { AIPromptInput } from "@/components/AIPromptInput";
import { FlashcardPreview } from "@/components/FlashcardPreview";
import { AppLayout } from "@/components/layout/AppLayout";
import { SyncToAnkiButton } from "@/components/SyncToAnkiButton";
import { Toast, type ToastVariant } from "@/components/Toast";
import type { AnkiCard } from "@/core/models/AnkiCard";
import { DEFAULT_ENGLISH_LEVEL, type EnglishLevel } from "@/core/models/EnglishLevel";

export default function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [amount, setAmount] = useState(3);
  const [level, setLevel] = useState<EnglishLevel>(DEFAULT_ENGLISH_LEVEL);
  const [cards, setCards] = useState<AnkiCard[]>([]);
  const [generating, setGenerating] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<{ message: string; variant: ToastVariant } | null>(
    null,
  );
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editBack, setEditBack] = useState("");

  const handleGenerate = async () => {
    setGenerating(true);
    setToast(null);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, amount, level }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Falha na geração");
      setCards(data.cards);
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Erro ao gerar cards",
        variant: "error",
      });
    } finally {
      setGenerating(false);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setToast(null);
    try {
      const response = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cards }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Falha na sincronização");
      setToast({
        message: "Cards sincronizados com sucesso no Anki",
        variant: "success",
      });
      setCards([]);
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : "Erro ao sincronizar",
        variant: "error",
      });
    } finally {
      setSyncing(false);
    }
  };

  const saveEdit = () => {
    if (editingIndex === null) return;
    setCards((prev) =>
      prev.map((card, i) =>
        i === editingIndex ? { ...card, backTranslation: editBack } : card,
      ),
    );
    setEditingIndex(null);
    setEditBack("");
  };

  return (
    <AppLayout>
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header>
          <h2 className="text-2xl font-bold text-text-primary">Gerar flashcards</h2>
          <p className="mt-1 text-text-secondary">
            Escolha o nível CEFR (A1–C2), descreva o tema das frases e a IA gera conteúdo na
            proficiência selecionada. Revise antes de enviar ao Anki.
          </p>
        </header>

        <AIPromptInput
          prompt={prompt}
          amount={amount}
          level={level}
          loading={generating}
          onPromptChange={setPrompt}
          onAmountChange={setAmount}
          onLevelChange={setLevel}
          onSubmit={handleGenerate}
        />

        {cards.length > 0 && (
          <section className="space-y-4" aria-label="Pré-visualização dos cards">
            <h3 className="text-lg font-semibold text-text-primary">Pré-visualização</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {cards.map((card, index) => (
                <FlashcardPreview
                  key={`${card.frontText}-${index}`}
                  card={card}
                  onEdit={() => {
                    setEditingIndex(index);
                    setEditBack(card.backTranslation);
                  }}
                  onDelete={() => setCards((prev) => prev.filter((_, i) => i !== index))}
                />
              ))}
            </div>

            {editingIndex !== null && (
              <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
                <label className="text-sm font-medium text-text-primary">
                  Editar tradução (PT)
                  <textarea
                    className="mt-2 w-full rounded-xl border border-border-subtle bg-surface-input p-3 text-text-primary outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:shadow-glow-focus"
                    value={editBack}
                    onChange={(e) => setEditBack(e.target.value)}
                  />
                </label>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="rounded-full bg-brand-primary px-4 py-2 font-medium text-surface-background"
                    onClick={saveEdit}
                  >
                    Salvar
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-border-subtle px-4 py-2 text-text-secondary transition hover:bg-surface-input"
                    onClick={() => setEditingIndex(null)}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <SyncToAnkiButton
                loading={syncing}
                disabled={cards.length === 0}
                onClick={handleSync}
              />
            </div>
          </section>
        )}
      </div>

      <Toast message={toast?.message ?? null} variant={toast?.variant} />
    </AppLayout>
  );
}
