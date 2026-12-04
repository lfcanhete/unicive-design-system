Aviso flutuante não bloqueante fixo no canto inferior direito, para confirmar ações concluídas sem tirar o foco do fluxo.

**Quem usa fornece:** `open`, `onClose`, `kind` (`success`, `danger`, `warning` ou `info`, padrão `info`), `children` (a mensagem) e, opcionalmente, `title`, `duration` (padrão 4000 ms; passe `0` para não fechar sozinho) e `closeLabel`.

- Montado em portal no `document.body` (em `z-index: 80`), então não é cortado por `overflow` nem preso por `transform` do `Sidebar`.
- Usa `role="status"` com `aria-live="polite"` e `aria-atomic="true"`.
- Sempre mostra ícone de formato distinto e a palavra do estado (`Sucesso`, `Erro`, `Atenção` ou `Informação`), nunca dependendo só da cor.
- Fecha sozinho após 4 s e pelo botão de fechar (`Fechar aviso`).
- Usa `shadow-overlay`, como os demais elementos sobrepostos, e respeita `prefers-reduced-motion: reduce`.
- Para erros que exigem ação ou leitura demorada, prefira `Alert` na página; para erro de um campo, use a mensagem no próprio campo.
