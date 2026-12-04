# Histórico de versões

## 1.4.0

Tudo é aditivo: sem mudança em componentes existentes.

- **Novos componentes:** `ProgressBar` (barra de progresso com rótulo obrigatório, `valueText`, tamanhos `sm`/`md` e `role="progressbar"`) e `Toast` (aviso flutuante fixo no canto montado em portal no `document.body`, com `role="status"`, ícone e palavra por `kind`, fechamento automático em 4 s e por botão, respeitando `prefers-reduced-motion`). Guias em `src/docs/ProgressBar.md` e `src/docs/Toast.md`.
- **17 ícones novos no `Icon`:** `home`, `target`, `bar-chart`, `trophy`, `medal`, `heart-pulse`, `lightbulb`, `shield-check`, `graduation-cap`, `calendar-check`, `flag`, `bell`, `user`, `file`, `lock`, `trending-up` e `hand-helping` (agora são 51, no mesmo traço de 1.8px na grade de 16px).
- **`examples/index.html`:** demonstra os 51 ícones, `ProgressBar` e `Toast` nos temas claro e escuro.

## 1.3.0

Tudo é aditivo: quem não usa as props e os componentes novos não vê mudança, com uma exceção (divisória do tema escuro, abaixo).

- **Novos componentes:** `Avatar` (foto ou iniciais), `SectionHeader` (rótulo de seção com contador, linha e ação), `Chip` (atalho em pílula), `Modal` (diálogo com foco preso, Esc e rolagem travada), `CommandPalette` e `SearchTrigger` (busca rápida estilo spotlight) e `Hero` (banner de abertura, com variante própria no tema escuro). Guias em `src/docs/`.
- **`Sidebar`:**
  - `collapseButton="header"`: botão de recolher só com ícone no cabeçalho (o padrão `footer` não muda).
  - Item sem `href` vira botão de ação; `tone: 'danger'` deixa o item vermelho no hover.
  - `account` e `accountItems`: conta da pessoa (foto, nome, papel) e itens abaixo, como "Sair".
- **`Topbar`, `AppHeader`:** `user.photoSrc` mostra a foto no lugar das iniciais.
- **Ícones novos:** `sun` e `moon` (agora são 34).
- **Tema escuro (único ajuste visual em quem já usa o pacote):** o token `header-divider` passa de `#2c302e` para `#39604d`. A linha do lado direito do `Sidebar`, as divisórias do rodapé, o contorno do item ativo e a borda inferior do `AppHeader` ficam visíveis contra o grafite. No tema claro nada muda.
- Origem: componentes e ajustes criados no Hub UniCIVE (portal, menu lateral, Minha conta) e promovidos ao sistema, conforme a regra de que o que mais de um app usa vira proposta para o pacote.

## 1.2.0

- **`Sidebar`:** nova prop `footerItems`, para itens fixos no rodapé da barra (ex.: Configurações).
- **Ícone novo:** `sliders` (agora são 32).
- Sem mudança em outros componentes.

## 1.1.0

- **Novo `Sidebar`:** menu lateral na cor da marca, com grupos, ícones, subitens, contador, modo recolhido (só ícones) e gaveta no celular.
- **Novo `Topbar`:** barra fina em superfície neutra, com botão de menu, título, ações e usuário.
- **10 ícones novos:** `menu`, `chevron-left`, `panel-left`, `grid`, `checklist`, `database`, `users`, `book`, `clock` e `log-out` (agora são 31).
- Guias em `src/docs/Sidebar.md` e `src/docs/Topbar.md`; `GUIDE.md`, `AGENTS.md` e `README.md` citam os componentes novos.
- Sem mudança nos componentes existentes. O `AppHeader` segue valendo para telas sem menu lateral.

## 1.0.0

- Primeira versão: tokens, tema Tailwind, componentes React, fonte Rethink Sans e logos.
