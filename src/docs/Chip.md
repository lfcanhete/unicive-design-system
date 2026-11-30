Atalho em pílula, discreto, para links externos e ações de apoio.

**Quem usa fornece:** `children` (o nome) e `href` (vira link) ou `onClick` (vira botão). `iconStart` aceita um nome de `Icon` (14px). `external` acrescenta o ícone de abrir em nova aba; combine com `target="_blank"` (o `rel` seguro é automático).

- Hierarquia: sistema interno é `Card`; link externo é `Chip`. Não use o ícone cheio (bloco verde) em links.
- Agrupe chips numa linha, depois de um `SectionHeader` ("Atalhos"). Quebram de linha em telas estreitas.
- Altura de 36px, foco com anel visível, hover em `tint`.
