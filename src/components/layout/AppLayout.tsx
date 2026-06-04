"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-background">
      <button
        type="button"
        className="fixed left-4 top-4 z-50 rounded-xl border border-border-subtle bg-surface-card p-2 text-text-primary shadow-glow-primary md:hidden"
        aria-label={sidebarOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setSidebarOpen((open) => !open)}
      >
        {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          aria-label="Fechar menu lateral"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-border-subtle bg-surface-card p-6 transition-transform md:static md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <h1 className="bg-brand-gradient bg-clip-text text-xl font-bold text-transparent">
            Anki Generator
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            Frases em inglês, tradução PT e sync com AnkiConnect.
          </p>
          <nav className="mt-8 space-y-2 text-sm text-text-secondary" aria-label="Navegação principal">
            <p className="font-medium text-brand-primary">Gerar cards</p>
          </nav>
        </aside>

        <main className="flex flex-1 flex-col p-4 pt-16 md:p-8 md:pt-8">{children}</main>
      </div>
    </div>
  );
}
