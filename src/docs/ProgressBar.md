Barra de progresso linear com rótulo visível e valor em texto.

**Quem usa fornece:** `label` (obrigatório, visível), `value`, `max` (padrão 100), `valueText` (ex.: `"4 de 6 casas"`; sem ele, mostra a porcentagem) e `size` (`sm` 6px ou `md` 10px, padrão).

- A trilha usa `surface-sunken` com contorno `border`, e o preenchimento usa `primary` — mantendo contraste acima de 3:1 nos temas claro e escuro.
- O elemento da trilha leva `role="progressbar"`, `aria-labelledby`, `aria-valuemin="0"`, `aria-valuemax`, `aria-valuenow` e `aria-valuetext`.
- Use `valueText` quando o progresso fizer mais sentido em unidades do domínio ("4 de 6 casas") do que em porcentagem.
- Com `prefers-reduced-motion: reduce`, a transição de largura é desligada.
