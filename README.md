# F1 Apex — Portal de Fórmula 1

Projeto desenvolvido para a disciplina de Desenvolvimento de Interfaces (CEUB - 2/2026). A ideia foi criar um portal informativo sobre a temporada 2026 de Fórmula 1, reunindo notícias, classificação, grid de pilotos, equipes e explicações técnicas da categoria.

---

## Como o projeto foi construído

### 1. Protótipo no Figma e Identidade Visual
Antes de ir para o código, montei o layout no Figma para definir a cara do site. Escolhi uma estética inspirada nas transmissões oficiais de automobilismo:
* **Cores:** Fundo escuro (`#080808` e `#111111`) para lembrar asfalto e fibra de carbono, combinado com vermelho (`#E60000`) nos destaques e botões. Também usei as cores oficiais das equipes (laranja da McLaren, vermelho da Ferrari, azul da Red Bull e verde-água da Mercedes) nos detalhes das tabelas e cartões.
* **Tipografia:** Usei a fonte *Barlow Condensed* em itálico para os títulos grandes (passando sensação de velocidade) e a *Inter* para os textos corridos, facilitando a leitura.

### 2. Estruturação em HTML5 (Versão 1)
Na primeira etapa do código (`index.html`), foquei apenas na estrutura semântica, sem estilização:
* Dividi a página usando tags semânticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>` e `<footer>`).
* Organizei o conteúdo em blocos: cabeçalho com controles de acessibilidade, capa principal com contagem regressiva para o próximo GP, faixa de notícias, carrossel de destaques, tabela do campeonato, grid de pilotos com barra de pesquisa, lista de equipes, glossário técnico de 2026 (Modo Overtake, Aerodinâmica Ativa X-Mode/Z-Mode, Undercut e compostos Pirelli), formulário de contato e área de login.
* Adicionei atributos `alt` em todas as imagens e `aria-label` nas seções e botões para melhorar a navegação por leitores de tela.

### 3. Estilização e Acessibilidade com CSS3 (Versão 2)
Com a estrutura pronta, criei o arquivo `style.css` para deixar o site fiel ao protótipo do Figma e atender aos critérios de acessibilidade (WCAG):
* **Layout e Responsividade:** Usei CSS Grid e Flexbox para alinhar os cartões de pilotos, a tabela dividida do campeonato e a grade assimétrica de notícias, adaptando tudo para telas menores com `@media (max-width: 900px)`.
* **Ajustes Visuais:** Configurei `object-fit: cover` com `object-position: top center` nas fotos dos pilotos para não cortar os rostos, e apliquei um degradê escuro na imagem da seção de tecnologia para garantir que o texto branco ficasse legível.
* **Animação do Ticker:** Fiz a faixa vermelha de notícias rodar da direita para a esquerda usando `@keyframes` no CSS, pausando automaticamente quando o usuário passa o mouse por cima (`:hover`).
* **Temas e Fontes:** Criei variáveis CSS (`:root` e `[data-theme="light"]`) para permitir a troca entre modo escuro e modo claro, além de preparar a variável `--base-size` para o aumento e diminuição de fonte (`A+` e `A-`).

### 4. Interatividade com JavaScript (Próxima Etapa - Versão 3)
Com o HTML e o CSS validados, a próxima etapa (`script.js`) é dar funcionalidade aos controles da tela: alternar a tabela entre Pilotos e Construtores, ativar os botões de modo claro/escuro e tamanho de fonte, filtrar os cartões de pilotos na barra de pesquisa, navegar pelos slides do carrossel e validar os formulários.

### 5. Correção de Erros e Ajustes Finos (Apos Versão 3)

---

## Estrutura de Pastas

```text
/
├── index.html        # Estrutura principal da página
├── style.css         # Estilização, variáveis de tema, responsividade e animações
├── script.js         # Interatividade (em desenvolvimento - V3)
└── img/              # Imagens dos pilotos e destaques da temporada

```text

Como rodar o projeto
Baixe ou clone este repositório.

Abra o arquivo index.html diretamente em qualquer navegador (Chrome, Edge, Firefox) ou use a extensão Live Server no VS Code.

Autor: Henrique Dantas Leal Ferreira

Curso / Instituição: CEUB — 2/2026