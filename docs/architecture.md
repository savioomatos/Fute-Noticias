# Arquitetura

## Visão geral

SPA estática, 100% no navegador. Sem backend, sem build, sem módulos ES (para funcionar por `file://`). Todos os scripts são clássicos e compartilham **um único namespace global `FN`**.

```
dados (FN.data)  →  núcleo (FN.db, FN.u, FN.storage…)  →  componentes (FN.cards, FN.charts…)  →  páginas (FN.pages.*)  →  app.js
```

### Ordem de carregamento (index.html)

1. `core/utils.js` (precisa vir antes dos dados: `FN.u`).
2. `data/*` na ordem de dependência: `countries → sources → competitions → clubs → national-teams → world-cup → titles → seasons → standings → players → matches → news → quiz`.
3. `core/storage, theme, db, art, filters, search`.
4. `components/*` (`toast, modal, ui, cards, charts, carousel, tables, header, footer`).
5. `router.js`, `pages/*` e por fim `app.js` (que registra as rotas e liga os eventos globais).

`db.js` e `utils.js` não tocam no DOM, o que permite validá-los em Node (`tools/validate-data.js`).

## Modelo de dados

Relacionamentos por identificador estável (slug):

- `clubs[].country → countries.id`; `clubs[].league → competitions.id`.
- `titles[] = { id: comp:ano:campeão, comp, who (clube ou seleção), year, season, note }` — **gerado** a partir de `championLists` (e de `worldCup.editions` para a Copa).
- `seasons[] = { comp, id, coverage, dataKind, zones[], sources[] }` e `standings[comp][season] = linhas`.
- `news[].clubs/comps/teams → ids`; `matches[].home/away → clube ou seleção (prefixo "sel-")`.
- Competições auxiliares (Taça Brasil, Robertão, Intercontinental, Mundial FIFA…) apontam para um **grupo de ranking** (`group`) que define como os títulos são somados e qual critério é exibido (`rankGroups`).

Todo cálculo (rankings, aproveitamento, médias, agrupamentos, campeões por país/década) está em `FN.db`/`FN.charts`/`FN.tables` e usa apenas os registros — nenhum total é escrito à mão. Os textos de notícia usam o token `{{t:competição:clube}}`, substituído por contagens calculadas.

## Roteamento

`router.js`: rotas por hash (`#/clube/real-madrid?x=y`), `add(padrão, handler, navKey)`.
O handler recebe `ctx { params, query, root, title(), onCleanup(), setQuery(), go() }`. Cada navegação limpa listeners/temporizadores registrados (`onCleanup`), troca o conteúdo de `<main>` e atualiza título, estado ativo do menu e foco/rolagem. `ctx.setQuery` usa `history.replaceState` (a URL do filtro é compartilhável, sem novo hashchange).

## Renderização segura

`FN.u.html` é uma *tagged template* que **escapa** toda interpolação por padrão; HTML já seguro é marcado com `FN.u.raw`. Não há `eval`, `new Function` nem `innerHTML` com texto de usuário não escapado. Eventos usam delegação (`data-action`, `data-*`), registrados uma vez por página ou no `document`.

## Arte gerada (sem imagens externas)

`core/art.js` gera em SVG: 42 bandeiras, escudos-monograma (cores do clube; **não** são os escudos oficiais), troféus, avatar neutro, logotipo e ilustrações de notícia (data URI). Uma `<img>` quebrada troca para um placeholder da identidade visual (`app.js`).

## Tema, movimento e acessibilidade

Variáveis CSS em `variables.css` (`:root` escuro, `[data-theme="light"]`). Tema salvo em `fn:theme`. `prefers-reduced-motion` desliga animações, autoplay do carrossel e rolagem suave. Abas com `role="tablist"` e setas; modal com foco preso e `Esc`; busca com `role="combobox"/listbox`; regiões `aria-live` para contagem de resultados e toasts.

## Desempenho

Imagens com dimensões reservadas e `loading="lazy"`; paginação "carregar mais" em listas grandes; `debounce` na busca e nos campos de filtro; `IntersectionObserver` para revelar elementos/barras/contadores; gráficos em SVG/CSS sem bibliotecas.
