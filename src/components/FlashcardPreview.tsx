"use client";

import { Pencil, Trash2 } from "lucide-react";
import type { AnkiCard } from "@/core/models/AnkiCard";

interface FlashcardPreviewProps {
  card: AnkiCard;
  onEdit: () => void;
  onDelete: () => void;
}

export function FlashcardPreview({ card, onEdit, onDelete }: FlashcardPreviewProps) {
  return (
    <article
      aria-roledescription="flashcard"
      className="flex flex-col gap-4 rounded-xl border border-border-subtle bg-surface-card p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-glow-primary"
    >
      <header className="flex items-start justify-between">
        <div className="flex gap-2">
          <span className="rounded-full border border-border-subtle px-2 py-0.5 text-xs font-medium text-brand-primary">
            EN
          </span>
          <span className="rounded-full border border-border-subtle px-2 py-0.5 text-xs font-medium text-status-success-text">
            PT
          </span>
        </div>
      </header>

      <div>
        <p className="text-lg font-semibold text-text-primary">{card.frontText}</p>
        <hr className="my-2 border-border-subtle" />
        <p className="text-base text-text-secondary">{card.backTranslation}</p>
      </div>

      <footer className="flex justify-end gap-2">
        <button
          type="button"
          aria-label="Editar card"
          onClick={onEdit}
          className="rounded-full p-2 text-brand-primary transition hover:bg-surface-input"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Excluir card"
          onClick={onDelete}
          className="rounded-full p-2 text-brand-primary transition hover:bg-surface-input"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </footer>
    </article>
  );
}
