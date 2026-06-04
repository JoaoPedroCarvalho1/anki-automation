# Anki Card Generator

Aplicação Next.js para gerar flashcards em inglês com Gemini, traduzir para português e sincronizar com Anki via AnkiConnect.

## Design (Gemini Dark Mode)

A interface usa um tema escuro inspirado no Gemini. Os **design tokens** ficam em `src/app/globals.css` (Tailwind v4 `@theme`); a especificação completa de UX, componentes e estados está em [`darkmode.md`](./darkmode.md).

| Token | Valor | Uso |
|-------|-------|-----|
| `surface-background` | `#0E0E10` | Fundo da aplicação |
| `surface-card` | `#131316` | Cards e sidebar |
| `surface-input` | `#1E1F24` | Textareas e selects |
| `brand-primary` | `#A8C7FA` | Botões e links |
| `text-primary` / `text-secondary` | `#E3E3E3` / `#8E9196` | Texto principal e apoio |
| `border-subtle` | `#282A2F` | Bordas e divisores |
| `status-error-*` / `status-success-*` | — | Toasts e feedback do Anki |

Classes utilitárias: `bg-surface-card`, `text-brand-primary`, `shadow-glow-primary`, `bg-brand-gradient`, etc.

## Arquitetura

- **Builder:** `AnkiCardBuilder`
- **Strategy:** `PhraseGenerationStrategy` (Gemini)
- **Adapter:** `AnkiConnectAdapter`, `GeminiAdapter`
- **Facade:** `CardGenerationFacade`
- **Command:** `GenerateCardsCommand`, `SyncCardsToAnkiCommand`

## Pré-requisitos

1. [Anki](https://apps.ankiweb.net/) com o add-on [AnkiConnect](https://foosoft.net/projects/anki-connect/)
2. Chave da API [Google Gemini](https://aistudio.google.com/apikey)

## Configuração

```bash
cp .env.example .env.local
# Edite GEMINI_API_KEY e opcionalmente ANKI_DECK_NAME
# Para áudio com AwesomeTTS: ANKI_TTS_ENABLED=true (veja .env.example)
npm install
npm run dev
```

### Áudio (MP3 armazenado)

Com `ANKI_TTS_ENABLED=true`, ao sincronizar o AnkiConnect baixa o áudio em inglês **só no campo Front** (Google TTS), no formato:

`which in those days was a lot of money.[sound:46 which in those.mp3]`

O verso (Back) fica só com a tradução em texto, sem áudio.

Compatível com revisão no desktop e no mobile. O Anki precisa estar aberto com AnkiConnect ativo durante a sincronização.

Abra [http://localhost:3000](http://localhost:3000).

## Testes (TDD)

```bash
npm test
npm run test:coverage
```

Cenários em estilo **Given-When-Then** em `src/tests/`.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm test` | Testes unitários e de integração |

<img width="1897" height="863" alt="image" src="https://github.com/user-attachments/assets/8b7a6882-2176-41cc-acc5-b0885c376edc" />

