*Aviso: O Next.js, a formatação de prompts para a IA (Gemini) e a construção de interfaces visuais (dropdowns para selecionar o nível) são conhecimentos externos às fontes fornecidas, que focam estritamente em arquitetura de software, princípios SOLID, TDD e padrões GoF. Utilizarei esses princípios arquiteturais para demonstrar como o seu código deve incorporar essa nova variável sem degradar a qualidade.*

Para adicionar a seleção de nível (A1 a C2) mantendo a sua arquitetura limpa, testável e escalável, você deve adaptar os padrões de projeto que estruturamos nos passos anteriores:

**1. Parametrização através do Padrão Command**
O padrão **Command** encapsula uma solicitação como um objeto, o que permite **parametrizar clientes com diferentes requisições**. O clique no botão do seu frontend em Next.js não deve processar a lógica diretamente. Em vez disso, ele passará o nível selecionado como um estado no objeto de comando.
*   **Exemplo:** O seu frontend vai instanciar `new GenerateCardsCommand(amount, "B2");` e enviá-lo ao backend. Isso preserva o desacoplamento entre quem emite a requisição (UI) e quem a executa.

**2. Injeção do Nível na Estratégia (Padrão Strategy)**
A sua integração com o Gemini utiliza o padrão **Strategy**, que define uma família de algoritmos, os encapsula e os torna intercambiáveis. Para suportar as proficiências de inglês, altere a assinatura da sua interface base `PhraseGenerationStrategy` para receber o parâmetro `level` (ex: `generate(amount, level)`). A classe concreta `GeminiPhraseGenerator` usará essa variável externa para instruir o *prompt* da IA.
*   **O que evitar (Anti-pattern):** Não crie uma classe diferente para cada nível (ex: `GeminiA1Generator`, `GeminiA2Generator`). Fazer isso geraria uma explosão excessiva do número de classes dentro do sistema, o que dificulta a manutenção, um problema comum quando padrões comportamentais são mal empregados.

**3. Planejamento de Futuro com O Princípio Aberto-Fechado (OCP) e Factory Method**
Um dos pilares estruturais é o Princípio Aberto-Fechado (OCP), que exige que o sistema esteja **aberto para extensão, mas fechado para modificação**. 
Se no futuro gerar conteúdo focado em nível C2 se tornar muito complexo para o Gemini e você preferir usar uma API dedicada a literatura avançada para os níveis C, você pode resolver isso com o padrão **Factory Method**. Este padrão define uma interface para criar objetos, mas **delega às subclasses a decisão de qual classe instanciar**. 
*   A sua `PhraseGeneratorFactory` avaliará a requisição. Se o parâmetro for "A1-B2", ela instancia e retorna a conexão com o Gemini; se for "C1-C2", ela retorna a conexão com o sistema literário, permitindo que os clientes escolham a estratégia apropriada em tempo de execução sem afetar o resto da aplicação.

**4. Guiando a Funcionalidade pelo Ciclo TDD**
Para garantir seus 80% de cobertura de código sem fragilizar a aplicação, guie o desenvolvimento com **Test-Driven Development (TDD)** e seus três passos clássicos: **Red** (escreva o teste que falha), **Green** (escreva o código para passar) e **Refactor** (melhore a estrutura).

Você deve criar o teste com a sintaxe **Given-When-Then** (Dado-Quando-Então), que funciona como uma especificação do comportamento do sistema:
*   **Given (Dado):** O seu Facade (`CardGenerationFacade`) está inicializado com um Mock do Gemini.
*   **When (Quando):** O comando acionar a geração de cards passando o nível "A1".
*   **Then (Então):** A estratégia mockada deve ser acionada garantindo que recebeu o argumento "A1", e a construção final do Anki Card deve possuir tags compatíveis.

**5. Aplicação do Padrão Decorator (Opcional para Lógicas Complexas)**
Se o nível da frase exigir manipulações antes ou depois do Gemini processá-las (por exemplo, passar frases "A1" por um limpador de gramática simplificado, ou adicionar marcações de pronúncia para iniciantes), utilize o padrão **Decorator**. Ele permite **anexar responsabilidades adicionais a um objeto dinamicamente** sem utilizar herança excessiva. Você envolveria o seu `GeminiPhraseGenerator` com um `BeginnerLevelDecorator`, modificando o comportamento da frase gerada em tempo de execução.

Seguindo essa estrutura, o nível viaja como um parâmetro limpo do seu framework front-end até a conexão com a IA, preservando o **Single Responsibility Principle (SRP)**, onde as regras de negócio de como a frase é construída não poluem as interfaces do sistema.*Aviso: O Next.js, a formatação de prompts para a IA (Gemini) e a construção de interfaces visuais (dropdowns para selecionar o nível) são conhecimentos externos às fontes fornecidas, que focam estritamente em arquitetura de software, princípios SOLID, TDD e padrões GoF. Utilizarei esses princípios arquiteturais para demonstrar como o seu código deve incorporar essa nova variável sem degradar a qualidade.*

Para adicionar a seleção de nível (A1 a C2) mantendo a sua arquitetura limpa, testável e escalável, você deve adaptar os padrões de projeto que estruturamos nos passos anteriores:

**1. Parametrização através do Padrão Command**
O padrão **Command** encapsula uma solicitação como um objeto, o que permite **parametrizar clientes com diferentes requisições**. O clique no botão do seu frontend em Next.js não deve processar a lógica diretamente. Em vez disso, ele passará o nível selecionado como um estado no objeto de comando.
*   **Exemplo:** O seu frontend vai instanciar `new GenerateCardsCommand(amount, "B2");` e enviá-lo ao backend. Isso preserva o desacoplamento entre quem emite a requisição (UI) e quem a executa.

**2. Injeção do Nível na Estratégia (Padrão Strategy)**
A sua integração com o Gemini utiliza o padrão **Strategy**, que define uma família de algoritmos, os encapsula e os torna intercambiáveis. Para suportar as proficiências de inglês, altere a assinatura da sua interface base `PhraseGenerationStrategy` para receber o parâmetro `level` (ex: `generate(amount, level)`). A classe concreta `GeminiPhraseGenerator` usará essa variável externa para instruir o *prompt* da IA.
*   **O que evitar (Anti-pattern):** Não crie uma classe diferente para cada nível (ex: `GeminiA1Generator`, `GeminiA2Generator`). Fazer isso geraria uma explosão excessiva do número de classes dentro do sistema, o que dificulta a manutenção, um problema comum quando padrões comportamentais são mal empregados.

**3. Planejamento de Futuro com O Princípio Aberto-Fechado (OCP) e Factory Method**
Um dos pilares estruturais é o Princípio Aberto-Fechado (OCP), que exige que o sistema esteja **aberto para extensão, mas fechado para modificação**. 
Se no futuro gerar conteúdo focado em nível C2 se tornar muito complexo para o Gemini e você preferir usar uma API dedicada a literatura avançada para os níveis C, você pode resolver isso com o padrão **Factory Method**. Este padrão define uma interface para criar objetos, mas **delega às subclasses a decisão de qual classe instanciar**. 
*   A sua `PhraseGeneratorFactory` avaliará a requisição. Se o parâmetro for "A1-B2", ela instancia e retorna a conexão com o Gemini; se for "C1-C2", ela retorna a conexão com o sistema literário, permitindo que os clientes escolham a estratégia apropriada em tempo de execução sem afetar o resto da aplicação.

**4. Guiando a Funcionalidade pelo Ciclo TDD**
Para garantir seus 80% de cobertura de código sem fragilizar a aplicação, guie o desenvolvimento com **Test-Driven Development (TDD)** e seus três passos clássicos: **Red** (escreva o teste que falha), **Green** (escreva o código para passar) e **Refactor** (melhore a estrutura).

Você deve criar o teste com a sintaxe **Given-When-Then** (Dado-Quando-Então), que funciona como uma especificação do comportamento do sistema:
*   **Given (Dado):** O seu Facade (`CardGenerationFacade`) está inicializado com um Mock do Gemini.
*   **When (Quando):** O comando acionar a geração de cards passando o nível "A1".
*   **Then (Então):** A estratégia mockada deve ser acionada garantindo que recebeu o argumento "A1", e a construção final do Anki Card deve possuir tags compatíveis.

**5. Aplicação do Padrão Decorator (Opcional para Lógicas Complexas)**
Se o nível da frase exigir manipulações antes ou depois do Gemini processá-las (por exemplo, passar frases "A1" por um limpador de gramática simplificado, ou adicionar marcações de pronúncia para iniciantes), utilize o padrão **Decorator**. Ele permite **anexar responsabilidades adicionais a um objeto dinamicamente** sem utilizar herança excessiva. Você envolveria o seu `GeminiPhraseGenerator` com um `BeginnerLevelDecorator`, modificando o comportamento da frase gerada em tempo de execução.

Seguindo essa estrutura, o nível viaja como um parâmetro limpo do seu framework front-end até a conexão com a IA, preservando o **Single Responsibility Principle (SRP)**, onde as regras de negócio de como a frase é construída não poluem as interfaces do sistema.