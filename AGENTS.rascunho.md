# Design System UniCIVE: contexto para o agente

Leia este arquivo inteiro antes de cada tarefa. Ele vale para todos os prompts neste repositório.

> Este repositório **é** o design system (`@unicive/design-system`). Os outros apps (hub, IDs Centro, ID VET) só o consomem. A seção "Regras de interface (para quem consome o pacote)" mais abaixo é o texto do `AGENTS.md` atual, preservado sem mudanças.

## O que é o projeto

Pacote único com a identidade e a interface dos apps internos do UniCIVE: tokens (CSS e JSON), tema Tailwind v3 e v4, componentes React, fonte Rethink Sans, logos em SVG e guia de marca (`GUIDE.md`). Funciona em Next.js, Vite, Replit, HTML puro e Moodle.

- Versão atual: **1.2.0** (`package.json`, `CHANGELOG.md`). Existe a tag git `v1.2.0`.
- Repositório remoto: `https://github.com/lfcanhete/unicive-design-system` (`git remote`).
- Licença: `UNLICENSED`, pacote `private`. Fonte Rethink Sans em SIL OFL 1.1 (`fonts/OFL.txt`).
- Componentes exportados: `Button`, `TextField`, `Select`, `Checkbox`, `Badge`, `Card`, `Alert`, `DataTable`, `Tabs`, `AppHeader`, `Sidebar`, `Topbar`, `Icon` (mais `iconNames`).

## Stack

- JavaScript puro em ESM (`"type": "module"`), sem TypeScript no código-fonte. Os tipos são escritos à mão em `src/types.d.ts`.
- Componentes React escritos como uma IIFE em `src/components.js` que usa `window.React` e publica `window.UniCIVE`. O build deriva dela o ESM (`dist/index.mjs`) e o UMD (`dist/unicive.umd.js`).
- Build: um script Node sem dependências (`scripts/build.mjs`, só módulos `node:`).
- `react` e `react-dom` (>=18) são `peerDependencies` opcionais. O `package.json` não tem `dependencies` nem `devDependencies`.
- Versão do Node: **A confirmar** (não há `engines`, `.nvmrc` nem `.node-version`; o hub usa Node 24).
- Gerenciador de pacotes: **A confirmar** (não há lockfile; o hub usa npm).

## Comandos

O `package.json` só tem estes scripts:

```bash
npm run build     # node scripts/build.mjs: regenera dist/ e tailwind/ a partir de src/
npm run prepare   # o mesmo build; roda sozinho quando o pacote é instalado a partir do GitHub
```

- **Testes, lint e typecheck: não existem** neste repositório (nenhum script, nenhuma configuração). Não invente esses comandos.
- Conferência manual: abrir `examples/index.html` direto no navegador (indicado no README). Nada foi executado nesta leitura.
- Rodar o app: não se aplica, é uma biblioteca.

## Pastas principais

| Pasta / arquivo | O que tem |
| --- | --- |
| `src/` | **Fonte da verdade.** `tokens.json`, `components.js`, `components.css`, `types.d.ts` e `docs/` (um `.md` por componente) |
| `dist/` | Gerado: `tokens.css`, `components.css`, `styles.css`, `index.mjs`, `unicive.umd.js`, `index.d.ts`, `tokens.json` |
| `tailwind/` | Gerado: `theme.css` (Tailwind v4) e `preset.cjs` (Tailwind v3) |
| `scripts/build.mjs` | Gerador de `dist/` e `tailwind/` |
| `fonts/` | `RethinkSans-wght.woff2` (variável 400 a 800) e licença. A fonte vai embutida (data URI) no `tokens.css` |
| `logos/` | 11 assinaturas em SVG e um `README.md` com o uso de cada uma |
| `examples/index.html` | Exemplo abrível direto no navegador |
| `GUIDE.md` | Guia de marca e de interface (cores, tipografia, logo, tom de voz) |
| `README.md` | Como guardar, instalar e usar o pacote |
| `CHANGELOG.md` | Histórico de versões |

## Convenções

- **Edite só `src/`** (e `scripts/build.mjs` quando o gerador mudar). `dist/` e `tailwind/` são gerados e levam o aviso "Não edite à mão". Depois de mexer em `src/`, rode `npm run build`.
- `dist/` e `tailwind/` **são commitados** (estão no `git ls-files`), porque os apps instalam direto do GitHub. Commite o resultado do build junto com a mudança em `src/`.
- `src/components.js` precisa continuar sendo uma IIFE `(function () { … })();` com `var React = window.React;` e `window.UniCIVE = {`. O build quebra se isso mudar.
- Componente novo: atualizar `src/components.js`, `src/types.d.ts`, `src/components.css`, a lista `names` e as declarações em `scripts/build.mjs`, e criar `src/docs/<Componente>.md`. Também atualizar `GUIDE.md`, `AGENTS.md` e `README.md` se citarem a lista de componentes.
- Ícone novo: entra em `src/components.js`; a contagem de ícones é registrada no `CHANGELOG.md` (hoje 32).
- Cores só por token. Tema escuro por `data-theme="dark"` ou classe `dark`. Classes de texto com prefixo `uc-` para não colidir com o app.
- Versionamento: uma entrada nova no `CHANGELOG.md`, `version` no `package.json` e tag `vX.Y.Z`. Os apps fixam a tag na URL de instalação. Regra de semver (o que é patch, minor, major): **A confirmar** (o histórico só mostra 1.0.0, 1.1.0 e 1.2.0, todos aditivos).
- Textos em português do Brasil; commits em português, pequenos, um por tarefa (padrão do hub; **A confirmar** para este repositório).

## Segurança

- Não há segredos, banco nem autenticação neste pacote. Não crie arquivos `.env` aqui.
- O repositório é privado: os apps precisam de acesso ao GitHub para instalar. Não cole tokens de acesso em `package.json`, `README.md` nem em exemplos.
- Não adicione dependências de terceiros sem necessidade: hoje o pacote não tem nenhuma. O `examples/index.html` e o README citam React via `cdn.jsdelivr.net` (versão 18.3.1 fixa); manter a versão fixa.
- Logos e marca são de uso interno do UniCIVE. Nunca recolorir nem redesenhar os SVGs.

## Decisões já tomadas (não reabrir)

- Um único pacote com tokens, tema Tailwind, componentes, fontes e logos (README).
- Instalação por tag do GitHub; no hub, `https://codeload.github.com/lfcanhete/unicive-design-system/tar.gz/refs/tags/v1.2.0`.
- Tailwind v3 e v4 suportados; no v4 a entrada é `@unicive/design-system/tailwind.css`.
- Tema claro e escuro por `data-theme`. Escuro em grafite neutro; verde só para marca e ação.
- Fonte única Rethink Sans, embutida no CSS. Títulos em 600, texto em 400.
- Componentes sem dependência de build: o mesmo código serve a ESM, UMD e HTML puro.
- `Sidebar` e `Topbar` (1.1.0) para apps com menu lateral; o `AppHeader` segue valendo para telas sem menu.

## Fora de escopo agora

Segundo o hub, faltam no design system **modal, paginação, busca e alternador de tema**, e eles são criados em `components/ui/` de cada app. Só viram componente do pacote se mais de um app precisar (proposta para versão nova). Não os adicione aqui sem essa decisão.

## A confirmar

1. Versão do Node usada para o build.
2. Gerenciador de pacotes (npm?) e se deve haver lockfile.
3. Se o `README.md` deve apontar para `lfcanhete/unicive-design-system`: ele cita `canhetejr/unicive-design-system` e `github:canhetejr/...`, mas o remoto real é `lfcanhete`.
4. Se `npm run build` produz `dist/` idêntico ao commitado (não rodei o build).
5. Se vale criar testes, lint ou typecheck para o pacote (hoje não há nenhum).
6. Regra de versionamento semver e quem publica a tag.
7. Se o texto de commit em português e "um commit por tarefa" também vale neste repositório.

---

## Regras de interface (para quem consome o pacote)

Texto do `AGENTS.md` atual, preservado. É o arquivo que o README manda copiar para a raiz de cada app.

# Interface: Design System UNICIVE

Este projeto usa o design system do UNICIVE (`@unicive/design-system`). Toda tela, componente ou estilo novo segue estas regras.

1. **Leia antes de criar UI:** `node_modules/@unicive/design-system/GUIDE.md` (marca, cores, tipografia, logo, tom de voz) e `node_modules/@unicive/design-system/dist/index.d.ts` (props dos componentes). Se o pacote estiver copiado em outra pasta, use o mesmo caminho dentro dela.
2. **Use os componentes do sistema** em vez de criar controles do zero: `Button`, `TextField`, `Select`, `Checkbox`, `Badge`, `Card`, `Alert`, `DataTable`, `Tabs`, `AppHeader`, `Sidebar`, `Topbar` e `Icon`, importados de `@unicive/design-system`.
3. **Cores só por token:** `var(--primary)`, `var(--surface)`, `var(--ink)` etc., ou as classes Tailwind equivalentes (`bg-primary`, `text-ink`, `border-border`). Nunca escreva hex soltos no código do app.
4. **Tema escuro** é `data-theme="dark"` (ou a classe `dark`) no `<html>`. Superfícies em grafite neutro; o verde fica só para marca e ação.
5. **Fonte:** Rethink Sans, já carregada pelo `tokens.css`. Títulos em 600, texto em 400.
6. **Logo:** use os SVGs de `logos/`. No `AppHeader` e sobre fundos escuros, use `unicive-horizontal-sobre-escuro.svg`. Nunca recolorir nem redesenhar.
7. **Textos** em português do Brasil, curtos e diretos; botões começam com verbo; erros dizem o que corrigir. Sem emoji: ícones vêm de `Icon`.
8. **Acessibilidade:** todo campo tem rótulo visível, estados levam ícone e palavra (nunca só cor) e o foco de teclado nunca é removido.
