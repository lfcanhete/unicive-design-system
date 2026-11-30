Círculo com a foto da pessoa ou, sem foto, as iniciais sobre `amarelo`.

**Quem usa fornece:** `name` (vira as iniciais e o nome acessível) e, se houver, `src` (a foto). `size` em px (padrão 32).

- Sem `src`: as iniciais dos dois primeiros nomes, em `ink-preto` sobre `amarelo`.
- Com `src`: a foto recortada em círculo (`object-fit: cover`). O app deve entregar a imagem já quadrada; recortar e reduzir no navegador antes de enviar (ex.: 512px) mantém o arquivo leve.
- Quando o nome já aparece em texto ao lado (menu, lista), passe `decorative` para o avatar não ser lido duas vezes por leitores de tela.
- A `Topbar` e o `AppHeader` aceitam `user.photoSrc`; a `Sidebar` aceita `account.photoSrc`. Não é preciso montar o avatar à mão nesses casos.
