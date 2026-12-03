# F1 Apex — Portal Informativo de Fórmula 1 (Temporada 2026)

O **F1 Apex** é um portal web interativo dedicado à Fórmula 1, desenvolvido como projeto final da disciplina de **Desenvolvimento de Interfaces — CEUB (2/2026)**. O site reúne notícias do paddock, contagem regressiva ao vivo para os Grandes Prêmios, classificação atualizada, perfis de pilotos e equipes, além de explicações técnicas sobre o regulamento de 2026.

---

## Funcionalidades e Recursos

- **Contagem Regressiva Dinâmica (Próximo GP):** Relógio atualizado em tempo real (dias, horas e minutos) apontando para o **GP de Abu Dhabi (Yas Marina • 06 DEZ)**, com troca automática de etapa conforme o calendário.
- **Acessibilidade Completa (WCAG):**
  - Controles no cabeçalho para diminuir (`A-`), resetar (`A`) e aumentar (`A+`) o tamanho da tipografia.
  - Alternância entre **Modo Escuro (padrão)**, **Modo Claro** e **Modo Alto Contraste** (preto, branco e amarelo).
  - Persistência das preferências do usuário via `localStorage`.
- **Faixa de Notícias Rápidas (News Ticker):** Barra contínua com manchetes da temporada e pausa automática ao passar o cursor.
- **Carrossel Deslizante de Destaques:** Navegação entre 5 matérias atuais da temporada 2026 com prévia lateral, botões (`← Anterior` / `Próximo →`) e rotação automática.
- **Tabela do Campeonato Interativa:** Alternância instantânea entre a classificação de **Pilotos** e **Equipes (Construtores)**.
- **Busca em Tempo Real:** Filtro instantâneo nos cartões de pilotos e construtoras conforme o usuário digita.
- **Tecnologia da F1:** Cartões explicativos sobre o *Modo Overtake*, *Aerodinâmica Ativa (X-Mode e Z-Mode)*, estratégia de *Undercut* e *Compostos de Pneus Pirelli*.
- **Rádio Paddock & Área do Fã:** Formulário de contato com feedback imediato e área de acesso com abas para **Entrar**, **Registrar-se** e recuperação de senha.

---

## Identidade Visual e Paleta de Cores

A interface combina a estética do automobilismo moderno com diretrizes de contraste e legibilidade:

| Elemento / Tema | Cor | Código Hex |
| :--- | :--- | :--- |
| Fundo Principal (Dark) | Preto Carbono | `#080808` |
| Superfícies / Cartões | Grafite Escuro | `#111111` / `#18181B` |
| Destaque Principal | Vermelho Motorsport | `#E60000` |
| Alto Contraste | Preto / Branco / Amarelo | `#000000` / `#FFFFFF` / `#FFFF00` |
| Scuderia Ferrari | Vermelho | `#E60000` |
| McLaren F1 Team | Laranja Papaya | `#FF8000` |
| Oracle Red Bull Racing | Azul | `#1E41FF` / `#4D6BFF` |
| Mercedes-AMG Petronas | Verde-água | `#00D2BE` |

---

## Tecnologias Utilizadas

- **HTML5:** Estrutura semântica e acessível (`aria-label`, `role`, hierarquia de títulos).
- **CSS3:** Variáveis CSS (`:root`), Flexbox, CSS Grid, animações (`@keyframes`), responsividade e temas dinâmicos (`data-theme`).
- **JavaScript (Vanilla ES6+):** Manipulação do DOM, contagem regressiva com `Date`, filtros em tempo real, carrossel deslizante, abas interativas e `localStorage`.
- **Google Fonts:** *Barlow Condensed* (títulos e números) e *Inter* (textos e tabelas).

---

## Estrutura de Arquivos

```text
f1-apex/
├── index.html                   # Estrutura principal do portal
├── style.css                    # Estilização, temas e responsividade
├── script.js                    # Interatividade, filtros, timer e acessibilidade
├── README.md                    # Documentação do projeto
└── img/
    ├── carrossel-largada.jpg    # Capa e Slide 1 do carrossel
    ├── carrossel-pitstop.jpg    # Slide 2 e seção de tecnologia
    ├── carrossel-ferrari.jpg    # Slide 3 do carrossel
    ├── carrossel-tecnologia.jpg # Slide 4 do carrossel
    ├── carrossel-abudhabi.jpg   # Slide 5 do carrossel
    ├── verstappen-redbull.jpg   # Foto do piloto Max Verstappen
    ├── leclerc-ferrari.jpg      # Foto do piloto Charles Leclerc
    ├── hamilton-mercedes.jpg    # Foto do piloto Lewis Hamilton
    └── norris-mclaren.jpg       # Foto do piloto Lando Norris
