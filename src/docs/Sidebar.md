Menu lateral do app, na cor da marca, com grupos, ícones, subitens, contador e modo recolhido. Fica ao lado do conteúdo e se transforma em gaveta no celular. Use com `Topbar`; o `AppHeader` continua valendo para telas sem menu lateral.

**Quem usa fornece:** `groups` (`{id, label?, items}[]`; cada item tem `id`, `label`, `href`, `icon`, `count?` e `children?`), `current` (id do item ou subitem ativo), `logoSrc` (use `unicive-horizontal-sobre-escuro.svg`), `logoCompactSrc` (use `unicive-simbolo-sobre-escuro.svg`), `title` (nome do app) e `homeHref`. Para o modo recolhido, passe `collapsed` e `onCollapsedChange`; para a gaveta no celular, `open` e `onClose`.

- Monte o layout em linha: `<div class="flex"><Sidebar/><div class="flex-1 min-w-0"><Topbar/>…</div></div>`. A barra ocupa a altura da tela e fica fixa (`sticky`).
- `footerItems` fixa itens no rodapé da barra, acima de Recolher menu: use para Configurações e outras áreas de administração. Aceitam o mesmo formato dos itens.
- Até 5 itens por grupo e um nível de subitens. O item com subitens continua sendo um link; a seta ao lado abre e fecha a lista. O subitem ativo abre a lista sozinho.
- O item ativo recebe `aria-current="page"` e fundo `header-active` com contorno; a palavra e o ícone dizem onde você está, não só a cor.
- `count` aparece como selo amarelo e some quando é 0. Recolhida, vira um selo pequeno sobre o ícone.
- Recolhida (a partir de 960px) mostra só ícones, com o nome no `title`. Guarde a escolha no app (ex.: `localStorage`).
- Abaixo de 960px a barra vira gaveta: `open` abre, Esc, o fundo, o botão de fechar e qualquer link chamam `onClose`. Ligue `open` ao botão de menu da `Topbar`.
- Todo ícone vem de `Icon` (`grid`, `checklist`, `database`, `users`, `book`, `clock`, `upload`, `download`, `plus`). O foco de teclado é amarelo e nunca é removido.
- Itens de navegação são links de verdade (`href`); use `onClick` só para navegação sem recarregar a página (`preventDefault`).
- **Botão de recolher:** `collapseButton="footer"` (padrão) mostra o item "Recolher menu" no rodapé. `collapseButton="header"` troca por um botão redondo só com ícone no canto do cabeçalho, ao lado do logo; recolhida, ele desce para logo abaixo do símbolo. O `header` é o recomendado para apps novos.
- **Itens de ação:** um item sem `href` vira `<button>`, para ações que não navegam (alternar tema, sair). Combine com `onClick`. Tema escuro: use os ícones `sun` e `moon`.
- **`tone: 'danger'`** no item deixa o fundo vermelho ao passar o mouse e ao focar (token `danger-solid`), para "Sair" e outras ações que encerram algo.
- **Conta da pessoa:** `account` (`{name, role?, photoSrc?, href?, current?}`) mostra avatar, nome e papel no rodapé, depois dos `footerItems`. Com `href` vira link (ex.: "Minha conta"). `accountItems` coloca itens logo abaixo (ex.: "Sair"). Isso dispensa a `Topbar` quando o menu lateral concentra a pessoa, o tema e a saída.
- Ordem do rodapé: `footerItems` (Administração, Tema), `footer`, conta, `accountItems`, e por fim o botão de recolher (no modo `footer`).
- Com ações no menu lateral, a barra do topo (`Topbar`) pode ser dispensada. No celular, ofereça um botão de menu para abrir a gaveta (`open`).
- No tema escuro a divisória e o contorno do item ativo usam `header-divider`, agora um verde escuro visível (`#39604d`), no lugar do cinza que sumia contra o fundo.

