"use client";

import { Loader2, Upload } from "lucide-react";

interface SyncToAnkiButtonProps {
  loading: boolean;
  disabled: boolean;
  onClick: () => void;
}

export function SyncToAnkiButton({ loading, disabled, onClick }: SyncToAnkiButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className={`sticky bottom-4 ml-auto flex items-center gap-2 rounded-full border px-8 py-3 font-semibold transition active:scale-95 ${
        loading
          ? "cursor-wait border-status-success-border bg-status-success-bg text-status-success-text opacity-80"
          : "border-status-success-border bg-status-success-bg text-status-success-text hover:shadow-glow-primary disabled:cursor-not-allowed disabled:opacity-50"
      }`}
    >
      {loading ? (
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
      ) : (
        <Upload className="h-5 w-5" aria-hidden />
      )}
      Sincronizar com Anki
    </button>
  );
}
