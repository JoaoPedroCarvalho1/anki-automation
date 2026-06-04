"use client";

import { AlertTriangle, CheckCircle } from "lucide-react";

export type ToastVariant = "error" | "success";

interface ToastProps {
  message: string | null;
  variant?: ToastVariant;
}

const variantStyles: Record<
  ToastVariant,
  { container: string; message: string; role: "alert" | "status"; live: "assertive" | "polite" }
> = {
  error: {
    container: "border-status-error-border bg-status-error-bg",
    message: "text-status-error-text",
    role: "alert",
    live: "assertive",
  },
  success: {
    container: "border-status-success-border bg-status-success-bg",
    message: "text-status-success-text",
    role: "status",
    live: "polite",
  },
};

export function Toast({ message, variant = "success" }: ToastProps) {
  if (!message) return null;

  const styles = variantStyles[variant];
  const Icon = variant === "error" ? AlertTriangle : CheckCircle;

  return (
    <output
      role={styles.role}
      aria-live={styles.live}
      className={`fixed bottom-6 right-6 z-50 flex max-w-md animate-slide-up items-center gap-3 rounded-xl border px-5 py-3 shadow-glow-primary ${styles.container}`}
    >
      <Icon className={`h-5 w-5 shrink-0 ${styles.message}`} aria-hidden />
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-text-primary">
          {variant === "error" ? "Algo deu errado" : "Sucesso"}
        </p>
        <p className={`text-xs ${styles.message}`}>{message}</p>
      </div>
    </output>
  );
}
