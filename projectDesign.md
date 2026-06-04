# UI/UX Specification: Anki Card Generator Design System

This document contains the structural and behavioral specifications for the Next.js/Tailwind components required for the Anki Card Generator application. Implement using functional React components and Tailwind CSS.

## Global Layout Structure
- **Type:** Organism / Layout
- **Description:** The main application wrapper containing a Sidebar and a Main Content area.
- **Responsiveness:**
  - **Mobile (360px):** Single column. Sidebar becomes a hidden off-canvas menu accessible via a Hamburger button.
  - **Tablet (768px) & Desktop (1440px):** `display: flex`. Sidebar has fixed width `w-64` (256px). Main Content takes `flex-1`.
- **Background:** `bg-gray-50`.

---

## Component: AIPromptInput
- **Type:** Molecule
- **Description:** The central text area where the user dictates what kind of phrases the Gemini AI should generate.

### 1. Anatomy & Layout
- **Container:** `flex`, `flex-col`, `gap-3`, `w-full`, `max-w-3xl`.
- **Textarea:** `min-h-[120px]`, `resize-y`, `p-4`, `rounded-xl` (12px border-radius), `bg-white`, `border border-gray-200`.
- **Footer Container:** `flex`, `justify-between`, `items-center` (holds a token/card amount selector on the left, and the Submit Button on the right).
- **Submit Button:** `px-6`, `py-2`, `rounded-md`, `flex`, `items-center`, `gap-2` (Text + Sparkles Icon).

### 2. Visual States (CSS/Tailwind Properties)
- **Textarea Focus:** `ring-2`, `ring-indigo-500`, `outline-none`, `border-transparent`. 
- **Submit Button Default:** `bg-indigo-600`, `text-white`, `shadow-sm`, `transition-all`.
- **Submit Button Hover/Focus:** `bg-indigo-700`, cursor pointer.
- **Submit Button Disabled / Loading State:** `opacity-60`, `cursor-not-allowed`. Replace icon with a spinning SVG loader. Text changes to "Gerando...".

### 3. Accessibility (A11y)
- **HTML Tags:** Use `<form>` to wrap the input and button.
- **ARIA Attributes:** - Textarea needs `aria-label="Prompt para a Inteligência Artificial"`.
  - Button needs `aria-disabled="true"` when in loading state.
- **Keyboard Navigation:** `TAB` to focus textarea, `TAB` to focus Card Amount Selector, `TAB` to focus Submit, `ENTER` to trigger submission.

---

## Component: FlashcardPreview
- **Type:** Molecule
- **Description:** Displays the generated flashcard data (Front/Back) before syncing to Anki.

### 1. Anatomy & Layout
- **Container:** `flex`, `flex-col`, `p-5`, `bg-white`, `rounded-xl`, `shadow-md`, `border border-gray-100`, `gap-4`.
- **Header:** `flex`, `justify-between`, `items-start`. (Contains language badges or tags like 'EN' and 'PT').
- **Body:** - **Front Text (Target Language):** `text-lg`, `font-semibold`, `text-gray-900`.
  - **Divider:** `<hr>`, `border-gray-100`, `my-2`.
  - **Back Text (Native Language):** `text-base`, `text-gray-600`.
- **Footer/Actions:** `flex`, `justify-end`, `gap-2` (Edit/Delete icon buttons).

### 2. Visual States
- **Container Default:** Standard shadow-md.
- **Container Hover:** Elevate to `shadow-lg`, transition transform `translate-y-[-2px]`, `duration-200`. (Makes cards feel tactile).
- **Action Buttons Hover:** Background `bg-gray-100`, `rounded-full`, `text-indigo-600`.

### 3. Accessibility (A11y)
- **HTML Tags:** `<article>` for the card container.
- **ARIA Attributes:** `aria-roledescription="flashcard"`. Action buttons must have `aria-label="Editar card"` and `aria-label="Excluir card"`.

---

## Component: SyncToAnkiButton (Sticky/Floating CTA)
- **Type:** Atom
- **Description:** The primary call-to-action to trigger the Facade/Adapter and send reviewed cards to Anki.

### 1. Anatomy & Layout
- **Placement:** Sticky at the bottom right of the screen or bottom of the cards grid.
- **Visuals:** `px-8`, `py-3`, `bg-emerald-500`, `text-white`, `rounded-lg`, `font-semibold`, `shadow-lg`, `flex`, `gap-2`, `items-center`.

### 2. Visual States
- **Hover:** `bg-emerald-600`.
- **Active:** `scale-95`.
- **Loading:** `bg-emerald-400`, `cursor-wait`. 

### 3. Accessibility (A11y)
- **Aria-live:** When clicked, a global toast notification should appear with `role="status"` and `aria-live="polite"` announcing "Cards sincronizados com sucesso no Anki".