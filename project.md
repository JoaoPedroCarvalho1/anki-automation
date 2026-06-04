```markdown
# 📚 Documentação de Arquitetura e Engenharia: Anki Card Generator

## 1. Visão Geral do Projeto
Aplicação em **Next.js** desenhada para executar rotinas diárias de geração automática de flashcards. O sistema gera frases em inglês utilizando IA (Gemini), obtém traduções e áudios em português, e envia os cards montados diretamente para um endpoint local do Anki. 

A arquitetura é construída com base nos princípios **SOLID** (com forte ênfase em SRP e DIP) e **Padrões de Projeto do GoF**. O desenvolvimento será estritamente guiado por **Test-Driven Development (TDD)**.

---

## 2. Estratégia de Testes (TDD & 80% Coverage)

Para garantir 80% de cobertura de código sem fragilizar a suíte de testes, a estratégia adotará a **Pirâmide de Testes (Test Pyramid)**:
* **Testes de Unidade (Unit Tests - Maior Volume):** Testes de baixo nível, rápidos e confiáveis, cobrindo toda a lógica de construção, adapters e comandos. As APIs externas (Gemini, Anki) deverão ser "mockadas" (simuladas) nesses testes.
* **Testes Subcutâneos (Integration Tests):** Uma camada intermediária operando diretamente na camada de serviço (Facade) sem invocar a UI, validando o fluxo orquestrado.
* **Testes de UI/E2E (Menor Volume):** Testes de ponta a ponta na interface em React do Next.js. Evitaremos o formato "ice-cream cone" (excesso de testes E2E), pois são lentos e frágeis.

### 2.1. O Ciclo Red-Green-Refactor
Todo o desenvolvimento de regras de negócio deve seguir 3 passos:
1. **Red:** Escrever um teste falho para a próxima funcionalidade.
2. **Green:** Escrever o código mínimo (e funcional) para o teste passar.
3. **Refactor:** Refatorar o código recém-criado e o antigo para mantê-lo limpo e bem estruturado.

### 2.2. Sintaxe Given-When-Then (BDD)
Os cenários de teste devem ser estruturados em três seções:
* **Given (Dado):** O estado inicial ou pré-condição do mundo (ex: endpoint do Anki mockado e Gemini respondendo com a frase 'Hello').
* **When (Quando):** O comportamento que está sendo especificado e testado (ex: o usuário dispara o comando de geração diária).
* **Then (Então):** As mudanças esperadas e validações (ex: o card final é construído em inglês e português, e o adaptador do Anki é chamado com sucesso).

---

## 3. Padrões de Projeto (GoF) Utilizados

A aplicação utilizará as seguintes abstrações para desacoplar implementações, seguindo o **Princípio da Inversão de Dependência (DIP)** (depender de abstrações e não de detalhes de baixo nível):

### 3.1. Builder (Criacional)
O padrão **Builder** será usado para construir o objeto complexo do Card passo a passo, separando a construção de sua representação final.
* **Exemplo de Uso:** `new AnkiCardBuilder().setFrontText(en).setBackTranslation(pt).setAudio(audioBase64).build();`

### 3.2. Strategy (Comportamental)
O padrão **Strategy** definirá famílias de algoritmos encapsulados de forma intercambiável.
* **Exemplo de Uso:** Uma interface `PhraseGenerationStrategy` será implementada pela classe concreta `GeminiPhraseGenerator`. Se no futuro a IA for trocada, cria-se uma nova classe sem afetar o resto do sistema.

### 3.3. Adapter (Estrutural)
O padrão **Adapter** converterá as interfaces de serviços externos (Anki local e API do Gemini) para a interface que a aplicação cliente espera. Ele permite que classes com interfaces incompatíveis trabalhem juntas, funcionando como um conector com código legado/externo.
* **Exemplo de Uso:** `AnkiLocalEndpointAdapter` implmenta a interface `FlashcardPublisher`.

### 3.4. Facade (Estrutural)
O padrão **Facade** fornecerá uma interface unificada e simples para um subsistema mais complexo de serviços.
* **Exemplo de Uso:** Um `CardGenerationFacade` orquestrará a chamada da IA (Strategy), da API de tradução/áudio e da publicação (Adapter do Anki). O frontend em React apenas invocará o método `facade.processDailyCards()`.

### 3.5. Command (Comportamental)
O padrão **Command** encapsulará a solicitação do usuário como um objeto parametrizado. 
* **Exemplo de Uso:** Um objeto `GenerateNightlyCardsCommand` desacopla a requisição do botão na UI do executor final.

---

## 4. Estrutura de Diretórios Sugerida (Next.js - App Router)

Esta estrutura separa a regra de negócio (Core) da infraestrutura (Next.js/React), favorecendo o Princípio da Responsabilidade Única (SRP).

```text
/src
  /app                        # Next.js Pages & UI (Camada de Apresentação)
    /api                      # Rotas HTTP Server-Side (Next.js API)
    page.tsx                  # Interface do Usuário (Botão "Gerar Cards")
  /core                       # Regras de Negócio e Interfaces (Puro TypeScript)
    /builders
      AnkiCardBuilder.ts      # Implementação do Padrão Builder
    /commands
      GenerateCardsCommand.ts # Implementação do Padrão Command
    /facades
      CardGenerationFacade.ts # Implementação do Padrão Facade
    /strategies
      PhraseGenerationStrategy.ts # Interface Strategy
  /infrastructure             # Implementações Concretas e Adapters
    /adapters
      AnkiConnectAdapter.ts   # Adapter para o Anki Local Endpoint
      GeminiAdapter.ts        # Implementação Strategy/Adapter para o Gemini
  /tests                      # Suíte de Testes (TDD)
    /unit
    /integration
```

## 5. Exemplo de Implementação com TDD (Given-When-Then)

**Test (Red):** `CardGenerationFacade.test.ts`
```typescript
// GIVEN (Dado)
const mockGeminiStrategy = new MockGeminiStrategy("Travel phrase");
const mockAnkiAdapter = new MockAnkiAdapter();
const facade = new CardGenerationFacade(mockGeminiStrategy, mockAnkiAdapter);

// WHEN (Quando)
await facade.processDailyCards(1); 

// THEN (Então)
expect(mockAnkiAdapter.getPublishedCards()).toHaveLength(1);
expect(mockAnkiAdapter.getPublishedCards().front).toBe("Travel phrase");
```

**Implementation (Green):** `CardGenerationFacade.ts`
```typescript
export class CardGenerationFacade {
  constructor(
    private phraseGenerator: PhraseGenerationStrategy, 
    private ankiPublisher: FlashcardPublisher // DIP: Dependendo de abstrações
  ) {}

  async processDailyCards(amount: number): Promise<void> {
    // 1. Gera a frase (Strategy)
    const phrase = await this.phraseGenerator.generate(amount);
    
    // 2. Constrói o Card (Builder)
    const card = new AnkiCardBuilder()
      .setFrontText(phrase)
      .setBackTranslation("Frase de viagem") // Placeholder de lógica futura
      .build();

    // 3. Envia (Adapter)
    await this.ankiPublisher.publish(card);
  }
}
```
```