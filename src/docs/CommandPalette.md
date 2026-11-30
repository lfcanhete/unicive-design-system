Busca rápida no estilo "spotlight": uma caixa no alto da tela, com campo e lista de resultados navegável pelo teclado. Vem com o `SearchTrigger`, o botão pequeno que a abre.

**Quem usa fornece:** `open`, `onClose` e `items` (`{id, label, description?, icon?, badge?, href?, external?, onSelect?}[]`). `label` e `placeholder` nomeiam o campo; `emptyText` troca o texto de "nada encontrado". `filter={false}` desliga o filtro interno (busca no servidor).

- Busca no servidor: use `filter={false}`, `onQueryChange` (recebe o texto a cada mudança, e `""` ao fechar) e `loading`. Controle o atraso (debounce) e ignore respostas atrasadas no app.
- Filtro interno: ignora maiúsculas e acentos; nome que começa com o termo vem primeiro, depois nome que contém, por fim a descrição.
- Teclado: setas escolhem, Enter abre, Esc fecha. O foco fica no campo.
- Ao escolher: `onSelect` roda se existir; senão `href` abre na mesma aba (ou em nova aba com `external`). A caixa fecha, exceto quando a página navega na mesma aba.
- **O atalho é do app.** O pacote não registra teclas globais. Padrão recomendado: `/` (fora de campos de texto) e `Ctrl`/`Cmd` + `K` chamam `setOpen(true)`.
- `SearchTrigger`: `onClick`, `label` (padrão "Buscar") e `shortcut` (padrão "/"; passe `""` para esconder). Coloque-o na ação do `SectionHeader`.
- O campo da caixa não tem rótulo visível acima, como em todo spotlight: o nome acessível vem de `label` e o texto de exemplo, de `placeholder`. É a exceção documentada à regra de rótulo visível.
- Mesmas camadas e cuidados do `Modal` (z-index 70; não renderize dentro do `Sidebar`).
