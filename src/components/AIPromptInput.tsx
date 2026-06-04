"use client";

import { Loader2, Sparkles } from "lucide-react";
import { FormEvent } from "react";
import {
  ENGLISH_LEVELS,
  ENGLISH_LEVEL_LABELS,
  type EnglishLevel,
} from "@/core/models/EnglishLevel";

interface AIPromptInputProps {
  prompt: string;
  amount: number;
  level: EnglishLevel;
  loading: boolean;
  onPromptChange: (value: string) => void;
  onAmountChange: (value: number) => void;
  onLevelChange: (value: EnglishLevel) => void;
  onSubmit: () => void;
}

const inputClassName =
  "rounded-xl border border-border-subtle bg-surface-input text-text-primary outline-none transition-shadow focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:shadow-glow-focus";

export function AIPromptInput({
  prompt,
  amount,
  level,
  loading,
  onPromptChange,
  onAmountChange,
  onLevelChange,
  onSubmit,
}: AIPromptInputProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!loading && prompt.trim()) {
      onSubmit();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-3xl flex-col gap-3"
    >
      <textarea
        aria-label="Prompt para a Inteligência Artificial"
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        placeholder="Ex: frases de viagem, negócios, situações no aeroporto..."
        className={`min-h-[120px] resize-y p-4 ${inputClassName}`}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
            Nível
            <select
              value={level}
              onChange={(e) => onLevelChange(e.target.value as EnglishLevel)}
              className={`px-3 py-2 ${inputClassName}`}
              aria-label="Nível de inglês CEFR"
            >
              {ENGLISH_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {ENGLISH_LEVEL_LABELS[lvl]}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
            Quantidade
            <select
              value={amount}
              onChange={(e) => onAmountChange(Number(e.target.value))}
              className={`px-3 py-2 ${inputClassName}`}
              aria-label="Quantidade de cards"
            >
              {[1, 2, 3, 5, 10].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          aria-disabled={loading || !prompt.trim()}
          className="flex items-center gap-2 rounded-full bg-brand-primary px-6 py-2 font-medium text-surface-background transition-all hover:opacity-90 focus:cursor-pointer focus:shadow-glow-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-surface-background" aria-hidden />
              Gerando...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-surface-background" aria-hidden />
              Gerar cards
            </>
          )}
        </button>
      </div>
    </form>
  );
}
