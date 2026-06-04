### 🗺️ UX Architecture & Heuristics

Para consolidar os três pilares que faltavam (State Management, Data Contracts e Edge Cases) sob a nova diretriz visual **Dark Mode inspirada no Gemini**, a arquitetura de experiência precisa equilibrar o aspecto imersivo e tecnológico com a clareza utilitária de uma ferramenta de produtividade.

* **State Management (Zustand):** Recomendo o uso do Zustand no lugar da Context API. O fluxo principal envolve o usuário editar, excluir e reordenar um array de flashcards no *Client-Side* antes do envio em lote. O Zustand previne re-renderizações desnecessárias em grids pesados e mantém o *boilerplate* mínimo, adequando-se perfeitamente ao ecossistema Next.js. Se o Anki falhar, o Zustand mantém os cards em memória, evitando perda de dados.
* **Data Contracts (JSON Strict Mode):** A interface do Gemini é fluida, mas nossa UI não pode ser. O *System Prompt* da sua `GeminiStrategy` deve exigir um formato JSON determinístico e usar o recurso `response_mime_type: "application/json"`. Isso garante que o gerador retorne propriedades exatas (`frontText`, `backText`) prontas para consumo pelo *Builder*.
* **Edge Cases & Falhas do Anki:** Se a requisição local (ex: porta `8765` do AnkiConnect) retornar *Timeout* ou `Connection Refused`, a UI deve bloquear a tela de sucesso, manter os cards visíveis e exibir um *Global Error Toast*. A ação de recuperação deve ser clara: "Verifique se o Anki está aberto e tente novamente".

---

### 🎨 Design Tokens (Gemini Dark Mode)

> **Implementação:** tokens aplicados em `src/app/globals.css` via `@theme` (Tailwind v4). Componentes usam classes semânticas (`bg-surface-card`, `text-brand-primary`, etc.). Resumo no [README](./README.md#design-gemini-dark-mode).

O visual do Gemini é caracterizado por fundos extremamente profundos (quase pretos, sem saturação), painéis com bordas sutis e translúcidas, tipografia clara e contrastante, e pontos de atenção com gradientes frios (azuis e púrpuras) que transmitem o "toque de IA".

* **Colors (Dark Theme):**
* `surface-background`: `#0E0E10` (Fundo primário da aplicação).
* `surface-card`: `#131316` (Fundo dos flashcards e modais).
* `surface-input`: `#1E1F24` (Fundo do textarea e inputs de texto).
* `brand-primary`: `#A8C7FA` (Azul pastel suave do Gemini para botões e links).
* `brand-gradient`: `linear-gradient(90deg, #A8C7FA 0%, #D3E3FD 100%)` (Usado em estados de loading de IA ou ícones de "Sparkle").
* `text-primary`: `#E3E3E3` (Contraste alto, suave aos olhos).
* `text-secondary`: `#8E9196` (Textos de apoio, placeholders).
* `border-subtle`: `#282A2F` (Bordas de separação e contornos de cards).
* `status-error-bg`: `#2B1515` (Fundo para toasts de erro).
* `status-error-text`: `#F28B82` (Vermelho acessível em fundos escuros).
* `status-success-text`: `#81C995` (Verde para confirmação do Anki).


* **Typography (Inter ou Google Sans):**
* Manter a escala fluida estabelecida anteriormente, priorizando pesos como `Medium (500)` para rótulos visando melhor legibilidade no escuro.


* **Shapes & Effects:**
* `border-radius-pill`: `9999px` (Para tags e botões de ação secundários).
* `border-radius-xl`: `16px` (Para os cards e o chat de input, trazendo um visual mais amigável).
* `glow-primary`: `0 0 20px 0 rgba(168, 199, 250, 0.15)` (Substitui o shadow clássico por um brilho sutil em elementos com foco).

**Mapeamento CSS → Tailwind**

| Token | Classe Tailwind |
|-------|-----------------|
| `surface-background` | `bg-surface-background` |
| `surface-card` | `bg-surface-card` |
| `surface-input` | `bg-surface-input` |
| `brand-primary` | `text-brand-primary`, `bg-brand-primary` |
| `brand-gradient` | `bg-brand-gradient` |
| `text-primary` / `text-secondary` | `text-text-primary`, `text-text-secondary` |
| `border-subtle` | `border-border-subtle` |
| `glow-primary` | `shadow-glow-primary` |
| foco em inputs | `shadow-glow-focus` |

---

### 🧩 Component Specification (Markdown para Coding IA)

Copie o bloco abaixo e entregue à sua IA de código. Ele inclui a definição de estado, o contrato de dados da IA e o componente de erro visual adaptados para o Dark Mode.

```markdown
# Engineering & UI Specifications: Dark Mode Integrations

This document defines the state management interface, AI data contracts, and the Error Handling UI component for the Anki Card Generator using a Gemini-inspired Dark Theme. Implement using Next.js, Zustand, and Tailwind CSS.

## 1. State Management (Zustand Store Interface)
- **File:** `store/useCardStore.ts`
- **Description:** Manages the generated flashcards in-memory.

```typescript
interface Flashcard {
  id: string; // uuid
  frontText: string;
  backText: string;
  tags: string[];
}

interface CardStore {
  cards: Flashcard[];
  isGenerating: boolean;
  isSyncing: boolean;
  setCards: (cards: Flashcard[]) => void;
  updateCard: (id: string, newFront: string, newBack: string) => void;
  removeCard: (id: string) => void;
  clearCards: () => void;
}

```

## 2. AI Data Contract (JSON Schema for Gemini)

* **Description:** The system prompt inside `GeminiStrategy` must enforce this exact JSON structure to avoid parsing errors in the UI.

```typescript
// Prompt instruction: "Return ONLY a valid JSON array matching this structure. No markdown formatting."
export interface GeminiCardResponse {
  cards: {
    frontText: string; // The phrase in the target language
    backText: string;  // The translated phrase
    tags: string[];    // Array of contextual tags (e.g., ["travel", "airport"])
  }[];
}

```

## 3. Component: SystemToast (Error/Success)

* **Implementado como:** `src/components/Toast.tsx` (`Toast` + prop `variant: "error" | "success"`).
* **Type:** Molecule
* **Description:** Global feedback component, critical for displaying AnkiConnect connection failures gracefully in Dark Mode.

### Anatomy & Layout

* **Container:** `fixed`, `bottom-6`, `right-6`, `flex`, `items-center`, `gap-3`, `px-5`, `py-3`, `rounded-xl` (16px), `border`, `max-w-md`, `z-50`.
* **Icon:** SVG matching the status (e.g., Alert Triangle for error, Check Circle for success).
* **Text Container:** `flex`, `flex-col`, `gap-1`.
* **Title:** `text-sm`, `font-medium`.
* **Message:** `text-xs`.



### Visual States (Tailwind Dark Mode)

* **Error State (Anki Down):**
* Background: `bg-[#2B1515]` (Deep red tint).
* Border: `border-[#5C2B2B]`.
* Text Primary: `text-[#E3E3E3]`.
* Text Secondary: `text-[#F28B82]`.


* **Success State (Anki Synced):**
* Background: `bg-[#14291B]` (Deep green tint).
* Border: `border-[#2B5C3B]`.
* Text Primary: `text-[#E3E3E3]`.
* Text Secondary: `text-[#81C995]`.


* **Animation:** `animate-slide-up` (from bottom-translate) and fade out after 5000ms.

### Accessibility (A11y)

* **HTML Tags:** Use `<output>` or `<div>` wrapped in a Toast Provider.
* **ARIA Attributes:**
* `role="alert"` for Errors.
* `role="status"` for Success.
* `aria-live="assertive"` for Errors (needs immediate attention).
* `aria-live="polite"` for Success.



## 4. Visual Adjustments for Existing Components (Dark Mode)

*Status: aplicado em `AIPromptInput`, `FlashcardPreview`, `AppLayout`, `SyncToAnkiButton` e `page.tsx`.*

* **AIPromptInput:**
* Background: `bg-[#1E1F24]`.
* Border: `border-[#282A2F]`.
* Focus State: `ring-1`, `ring-[#A8C7FA]`, `border-[#A8C7FA]`, `shadow-[0_0_15px_rgba(168,199,250,0.1)]`.
* Submit Button: `bg-[#A8C7FA]`, `text-[#0E0E10]`, `font-medium`.


* **FlashcardPreview:**
* Background: `bg-[#131316]`.
* Border: `border-[#282A2F]`.
* Front Text: `text-[#E3E3E3]`.
* Back Text: `text-[#8E9196]`.
* Divider: `border-[#282A2F]`.



```

```