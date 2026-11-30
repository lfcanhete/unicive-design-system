Diálogo centralizado sobre um fundo escurecido, para confirmar ações e pedir informações curtas.

**Quem usa fornece:** `open`, `onClose`, `title` e, conforme o caso, `description`, `children` (o corpo) e `footer` (os botões). `size`: `sm` 400px, `md` 520px (padrão), `lg` 720px.

- O foco vai para dentro do diálogo ao abrir, fica preso nele (Tab e Shift+Tab) e volta ao elemento de origem ao fechar. Esc, clique no fundo e o botão de fechar chamam `onClose`. A rolagem da página fica travada enquanto aberto.
- Rodapé: botão de cancelar à esquerda do principal; no máximo um `primary` ou `danger`. Texto dos botões começa com verbo ("Cancelar", "Sair", "Excluir usuário").
- Confirmação destrutiva: `role="alertdialog"` e botão `variant="danger"`. Diga o que vai acontecer em uma frase.
- Posição: `fixed` em `z-index: 70`, acima da gaveta do `Sidebar` (60). **Não renderize dentro do `Sidebar`**: no celular a barra tem `transform` e prende elementos `fixed` ao tamanho dela. Em React, use `createPortal(<Modal/>, document.body)` quando o gatilho estiver dentro da barra.
- É a única superfície com sombra (`shadow-overlay`), junto com o `CommandPalette`.
