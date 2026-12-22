# @kurajs/docs

## 0.2.6

### Patch Changes

- [#101](https://github.com/kurajs/kura/pull/101) [`680b105`](https://github.com/kurajs/kura/commit/680b105f33d97b7d59cf48e021873de69228ad7c) Thanks [@linyiru](https://github.com/linyiru)! - Fix the Markdown links in the fallback `/llms.txt` list ([#100](https://github.com/kurajs/kura/issues/100)). Links now respect the docs mount and any static deployment subpath. The index links to `/index.md` at the site root, `/guide.md` under `/guide`, and `/docs.md` at the default mount. Copy Markdown and links between Markdown pages use the same URLs. The HTML index uses the mount itself so June can prerender it.

  Recognize the route `llms` export in stable June 0.2 releases. Generated sites use June's sectioned list once and can build from a clean checkout without importing `app/_content.ts` before June generates it. Older June releases retain the fallback list.

## 0.2.5

### Patch Changes

- [#98](https://github.com/kurajs/kura/pull/98) [`53e7197`](https://github.com/kurajs/kura/commit/53e719708644c11fca4d2e16921f705d451eeb39) Thanks [@linyiru](https://github.com/linyiru)! - Add a frontmatter `sidebarTitle`: a short label for the navigation chrome while the page keeps its full `title`. The sidebar (folder, `section` and `config.nav` models alike, folder index pages included, and a nested folder's header when its index page sets one) and the prev/next pager show `sidebarTitle`; the H1, the page `<title>`, search hits and `/llms.txt` keep `title`. Help centers whose titles are long questions ("How do I set up a bundle discount for two courses?") can now list them as "Bundle discount" without shortening the heading readers and search engines see.

  A `config.nav` page label (`{ slug, title }`) still wins over `sidebarTitle`, and a blank or non-string value falls back to `title`.

## 0.2.4

### Patch Changes

- [#95](https://github.com/kurajs/kura/pull/95) [`713ad03`](https://github.com/kurajs/kura/commit/713ad031c628952a1844237bf5ae174b1a9bed83) Thanks [@linyiru](https://github.com/linyiru)! - List the docs in `/llms.txt` from the docs route instead of a hand-built list, on June versions that support it. `kura.docRoute.llms` returns one entry per doc for June's route `llms` export (`@junejs/server` ≥1.0.0-dev.29): sections follow the sidebar groups, in sidebar order, each link carries the page's frontmatter `description`, and pages the sidebar leaves out are listed under "Docs". Only the default locale is listed.

  The generated docs route now exports `llms`, and the CLI checks which `@junejs/server` its `june` bin resolves. On a June that reads the export, the generated config passes `kuraJuneConfig(…, { routeLlms: true })`, which drops the flat "## Docs" list `kuraLlms` used to add, so no doc is listed twice. On older June the export is ignored and the flat list stays, so llms.txt is unchanged there.

  The home route (which renders the first doc) and the search page (a query UI) now declare `llms: false` and are left out of `/llms.txt` on June versions that read it; the generated routes export it.

  Sites with hand-written route files can opt in by adding `export const llms = kura.docRoute.llms;` to the docs route and passing `{ routeLlms: true }` to `kuraJuneConfig`, once they run June ≥1.0.0-dev.29.

## 0.2.3

### Patch Changes

- [#93](https://github.com/kurajs/kura/pull/93) [`bf1b061`](https://github.com/kurajs/kura/commit/bf1b06124898d08df0b66b0f787e03c4144b516a) Thanks [@linyiru](https://github.com/linyiru)! - Anchor every heading with June's GitHub-compatible id, whichever path rendered the page. `slugify` and `createSlugger` are now June's algorithm (github-slugger's: `_` and letters of every script are kept, each space becomes a `-`, a heading that slugs to nothing gets `section`), and a new `headingIds(html)` pass copies June's: every heading h1–h6 gets an id, one de-dup across the whole document, entities decoded before slugging, an existing id kept, an empty `id=""` dropped. `processHtml` and the search indexer both run it, so MDX pages (whose precompiled headings are bare) and pages from an older June now carry the same anchors June gives its own html, and search deep links land on them.

  Some anchors change: a heading with `_`, `&`, runs of spaces, or an entity (e.g. `API_KEY vs. api key` was `#apikey-vs-api-key`, now `#api_key-vs-api-key`), a heading whose text repeats the page's h1 (h1 now counts in the de-dup), and h5/h6, which now carry an id. In-page links written against the old anchors need updating.

  The algorithm is copied from `@junejs/core/slug` rather than imported, because the stable June 0.1.0 that the peer range still admits doesn't export it.

## 0.2.2

### Patch Changes

- [#91](https://github.com/kurajs/kura/pull/91) [`97d884c`](https://github.com/kurajs/kura/commit/97d884cbcf841542321dddeca4631f57925bdaee) Thanks [@linyiru](https://github.com/linyiru)! - Reuse June's heading ids instead of recomputing them. June now renders every content heading with a GitHub-compatible `id`, which is the single source of truth. `processHtml` (the right-rail ToC), the keyword index, and the semantic index now all read the `id` already on the heading, so every deep link lands on the anchor that is actually on the page. That matters where Kura's own `slugify` differs from GitHub's; for example, it drops `_`.

  - `processHtml` matches headings with attributes, reuses an existing `id`, and keeps a heading's other attributes. It adds an `id` only to a bare heading from an older June, and never reuses one already on the page. A folded "Table of Contents" keeps June's `id` too.
  - The semantic index builds its sections from the rendered HTML, like the keyword index, so both carry June's ids. The markdown split stays the fallback for an entry without HTML.
  - Search indexes the HTML each page actually renders: the precompiled MDX when there is one, else the entry's own HTML. That covers the server keyword index, the semantic index (`kura index` now precompiles MDX before embedding), and the static-site corpus. The MDX precompile emits bare headings, so an MDX page is anchored by Kura's slug, and its search hits now point at that anchor instead of at a June id the page doesn't carry.

  Backward compatible: output from an older June, with bare headings, is anchored exactly as before.

## 0.2.1

### Patch Changes

- [#86](https://github.com/kurajs/kura/pull/86) [`f377ca4`](https://github.com/kurajs/kura/commit/f377ca4623fcc0c4ebd225e77620243873469cbb) Thanks [@linyiru](https://github.com/linyiru)! - Widen the `@junejs/core` peer range to `>=0.1.0 <0.3.0 || >=0.2.0-0 <0.3.0` so June's `0.2.0-dev.*` prereleases (the `dev` dist-tag, where June ships fixes today — e.g. the client-router fragment-navigation fix in `0.2.0-dev.39`) satisfy the peer. Under strict semver a prerelease only matches a range that carries a prerelease comparator on the same `major.minor.patch`, so the old `>=0.1.0 <0.2.0` — and a naive `<0.3.0` — never matched a `0.2.0-dev.N` core at all; the second alternative is what admits them. Stable `0.1.x` and `0.2.x` remain accepted.

## 0.2.0

### Minor Changes

- [#84](https://github.com/kurajs/kura/pull/84) [`fb9d912`](https://github.com/kurajs/kura/commit/fb9d912b53b47f18bd49d80ad5d52e4e0fe69db2) Thanks [@linyiru](https://github.com/linyiru)! - Add an MDX rendering extension point: a user components map that merges over the curated defaults.

  Point `mdxComponents` at a module whose default export is a components map (or drop an
  `app/mdx-components.ts` — Next.js-style — and it's auto-detected). The CLI merges its exports over
  Kura's curated components (Callout, Card, Cards, Steps, Step, Tabs, Tab) for every render, so the
  override reaches `kura build`, `kura dev`, and the runtime fallback alike (all read the same frozen
  `app/_mdx.ts`). The common case is an `img` override — resolve a CDN URL + `width`/`height` + a blur
  placeholder from a manifest at build, so the pixels never need to exist in git.

  - Declarative by design: the value is a module **path** (string), so `kura index` keeps reading your
    config as text and never executes it; the module itself is dynamically imported at precompile time.
    Works from `kura.config.ts` (`mdxComponents: "./app/mdx-components.ts"`) or `kura.toml`
    (`mdx_components = "..."`).
  - Editing the components module invalidates the content hash, so `kura dev` picks it up on restart.
  - **MDX mode only** — `markdown: "commonmark"` has no JSX/component layer, so components are ignored
    there (use a rehype-level transform for HTML rewrites).
  - Internally, the `mdxToHtml` cache is now keyed on the components-map identity, so a custom map
    caches correctly across a build instead of bypassing the cache.

## 0.1.1

### Patch Changes

- [#81](https://github.com/kurajs/kura/pull/81) [`ceb342e`](https://github.com/kurajs/kura/commit/ceb342e4e3989e42af71ea9d7d67c8b5ab54ad44) Thanks [@linyiru](https://github.com/linyiru)! - Fix sidebar nav-tab sync hiding content `<Tabs>` on load: the shell's tab groups
  now use `data-nav-tab` instead of `data-tab`, which the content Tabs component owns
  for its buttons/panels. Previously, on any site with root-meta nav tabs, `sync()`'s
  document-wide `[data-tab]` query set `hidden` on every content tab button and panel
  (none match the active nav-tab key), collapsing each `<Tabs>` block to an empty box —
  and the outlet MutationObserver re-applied it after every soft-nav.

## 0.1.0

### Minor Changes

- [`4c25d3c`](https://github.com/kurajs/kura/commit/4c25d3c9beb26df25d7849fe7326d629d453d9e3) Thanks [@linyiru](https://github.com/linyiru)! - Kura 0.1.0 — adopt the June 0.1.0 line

  June released `@junejs/core` and `@junejs/server` 0.1.0 (the `@junejs/cli` orchestrator stays 0.0.51 but now depends on `>=0.1.0`, so the whole runtime resolves to the 0.1.0 line). `@kurajs/docs` now peers `@junejs/core` at `>=0.1.0 <0.2.0` (was `<0.1.0`) — a required, consumer-visible move, since a project on June 0.0.x must upgrade. June 0.1.0 is additive at Kura's import surface (every subpath Kura uses — `route`, `config`, `agent`, `i18n`, `outlet`, `islands-client` — still exists), and the full suite is green on it: all package builds, 302 tests, `examples/docs` build, and a running dev server serving HTML / `.md` / i18n / `/search` / `/mcp`. The whole `@kurajs/*` set moves to 0.1.0 together so the Kura version line tracks June's.

### Patch Changes

- Updated dependencies [[`4c25d3c`](https://github.com/kurajs/kura/commit/4c25d3c9beb26df25d7849fe7326d629d453d9e3)]:
  - @kurajs/core@0.1.0
  - @kurajs/search@0.1.0
  - @kurajs/tokenizers@0.1.0
  - @kurajs/ctrlk@0.1.0

## 0.0.54

### Patch Changes

- [#75](https://github.com/kurajs/kura/pull/75) [`f8d586d`](https://github.com/kurajs/kura/commit/f8d586d4bc535d4c1e3b17e69601af589a660ef8) Thanks [@linyiru](https://github.com/linyiru)! - Widen the `@junejs/og` dependency from `^0.0.4` to `>=0.0.5 <0.1.0`

  `^0.0.4` is an exact pin (npm caret on a `0.0.z` version allows only that z), so `@kurajs/docs`
  dragged in `@junejs/og@0.0.4`, whose edge backend STATICALLY re-exports `@vercel/og` — its
  top-level `./yoga.wasm?module` import can't be bundled, breaking Vercel/serverless builds that
  carry the OG route. `@junejs/og@0.0.5` lazy-loads `@vercel/og` and fixes this. Widening to a
  range lets consumers resolve `0.0.5+` (the lazy backend) transitively, so they no longer need a
  `pnpm.overrides` pin to escape the broken `0.0.4`.

## 0.0.53

### Patch Changes

- [#73](https://github.com/kurajs/kura/pull/73) [`bfc113b`](https://github.com/kurajs/kura/commit/bfc113bf2633d17d82d97761153962baacef259c) Thanks [@linyiru](https://github.com/linyiru)! - Long sidebars reveal the active page on load: the shell's sync script scrolls the sidebar's own container (never the page) so the current item is centered when it is out of view — a full page load no longer resets a long nav to the top. No-ops when the item is already visible (soft-nav keeps its scroll) and on mobile; runs after active-folder expansion so measurements see the final layout.

## 0.0.52

### Patch Changes

- [#69](https://github.com/kurajs/kura/pull/69) [`4d92fbf`](https://github.com/kurajs/kura/commit/4d92fbfc2990cda407dc33f8fe2b3069156114c0) Thanks [@linyiru](https://github.com/linyiru)! - Content-image groundwork (docs side, inert until the CLI freezes an asset manifest): `<img src>` in rendered pages and the static search corpus rewrites to `/assets/<content-relative-path>` when the referenced file is in the frozen manifest; markdown image targets rewrite on the agent surfaces via the shared scanner's new opt-in `resolveImage`; and an `<a href>` pointing at an on-site-copied asset goes to the site copy instead of the repo blob. Resolution is content-tree-relative (works in isolated builds where repo paths are absent) with two-step variant fallback (locale mirrors share the default tree's files). Asset URLs are language-less and never carry a locale prefix. Sites without a manifest are byte-identical.

## 0.0.51

### Patch Changes

- [#67](https://github.com/kurajs/kura/pull/67) [`5a158ec`](https://github.com/kurajs/kura/commit/5a158ec3b6feda9456d2c3480607d08a1afeea8d) Thanks [@linyiru](https://github.com/linyiru)! - Locale-scoped search on every path. Each locale's static search.json now carries its own MERGED corpus (its translations plus untranslated defaults — the same pages the reader browses), the server keyword index is per-locale (memoized, bounded by the declared tags), and the hybrid vector side filters to the locale's view with an over-fetch floor so scoped recall can't collapse. MCP search_docs gains an optional `locale`. Also fixes a latent bug: a CJK-default-locale site's corpus and queries now tokenize by the default locale instead of latin. No-i18n sites are byte-identical (proven by an envelope byte-parity test).

## 0.0.50

### Patch Changes

- [#65](https://github.com/kurajs/kura/pull/65) [`1870721`](https://github.com/kurajs/kura/commit/18707214c40fe0e1ec6d380a2f161c63132080c0) Thanks [@linyiru](https://github.com/linyiru)! - A link whose TEXT is a code span (`[`file.toml`](../file.toml)`, everywhere in real docs) now rewrites: the code-span guard skips a link only when its TARGET sits inside a span (a quoted example), instead of splitting the line around spans — which stranded the `](target)` from its `[text` and made both the markdown surfaces and the CLI's corpus scan blind to such links.

## 0.0.49

### Patch Changes

- [#61](https://github.com/kurajs/kura/pull/61) [`27b1e0a`](https://github.com/kurajs/kura/commit/27b1e0a9e449579355712b3514e995154969e465) Thanks [@linyiru](https://github.com/linyiru)! - Own-key lookups for the frozen link maps: a slug named like an Object.prototype member ("toString", "constructor") now misses cleanly instead of resolving an inherited function.

## 0.0.48

### Patch Changes

- [#62](https://github.com/kurajs/kura/pull/62) [`1da00e9`](https://github.com/kurajs/kura/commit/1da00e9cc0dbc59d631afe01cab2c9a2bdae7c37) Thanks [@linyiru](https://github.com/linyiru)! - Add the lean `@kurajs/docs/links` subpath export (June-free entry to the link resolver) and export `resolveRepoPath` — the CLI's corpus scan shares the resolver's exact path semantics (per-segment escape decoding, repo-root escape rejection).

## 0.0.47

### Patch Changes

- [#59](https://github.com/kurajs/kura/pull/59) [`4ab0612`](https://github.com/kurajs/kura/commit/4ab0612cd53b0928438fc9f44e42cdbfebc05bf0) Thanks [@linyiru](https://github.com/linyiru)! - 3-tier in-content link resolution (docs side, inert until the CLI freezes LinkData): with `app/_links.ts` each page resolves authored links from its own source path — on-site targets become site URLs (path-exact, with index/README folder-page aliases), repo files not on the site become repo web URLs (blob/tree, anchors kept), unknowns stay authored. Adds the top-level `repo` config field ("owner/name" | url | false, kura.toml parity), agent-surface rewriting (.md/.json projections via a fence-aware markdown rewriter, per-entry locale binding for the static search corpus, `source.path` on MCP get_page), and keeps the legacy slug/basename matcher as the rescue net — without LinkData every output is byte-identical to before.

## 0.0.46

### Patch Changes

- [#57](https://github.com/kurajs/kura/pull/57) [`7196a74`](https://github.com/kurajs/kura/commit/7196a74a96904cc6e372d89b05d008aa524c73b6) Thanks [@linyiru](https://github.com/linyiru)! - Fold a hand-written in-page "Table of Contents" into a collapsed `<details>` (closed by default), drop its now-duplicate entry from the right-rail "On this page", and strip the `---` rules that fenced it. Only a list that is mostly in-page anchor links is wrapped, so ordinary lists are left untouched. Pure HTML/CSS, no JS.

## 0.0.45

### Patch Changes

- [#55](https://github.com/kurajs/kura/pull/55) [`bed43b5`](https://github.com/kurajs/kura/commit/bed43b569d10f3abcb7e8e6989114f5e776a43f9) Thanks [@linyiru](https://github.com/linyiru)! - Fix footer deploy-root links. The `llms.txt` link was hardcoded `/llms.txt`, so on a site deployed under a subpath (e.g. GitHub Pages `/openab`) it 404'd instead of resolving to `/openab/llms.txt` — llms.txt lives at the deploy root, not under the docs basePath or a locale, so it now gets the deploy prefix. The `MCP` link (a server route that a static build never emits) is now hidden on static targets instead of pointing at a dead `/mcp`.

## 0.0.44

### Patch Changes

- [#53](https://github.com/kurajs/kura/pull/53) [`047db53`](https://github.com/kurajs/kura/commit/047db53c3ffa2ce6e60bbea819d51137bb0459ed) Thanks [@linyiru](https://github.com/linyiru)! - Rich HTML search previews. Previews showed raw markdown (`|table|`, code fences, `**bold**`) — now the search index is built from the rendered HTML: clean text for BM25 (`htmlToText`) and each section's HTML for a formatted preview (tables, code, lists, links render instead of markdown syntax). The static corpus ships HTML only (client derives index text with a cheap regex, no parser; ~360 KB gz, +6%), per-query payload unchanged. `@kurajs/ctrlk` items gain `excerptHtml` (rendered via innerHTML after a DOM-based sanitize that drops scripts, event handlers, and `javascript:` URLs). Relevance is unchanged.

- Updated dependencies [[`047db53`](https://github.com/kurajs/kura/commit/047db53c3ffa2ce6e60bbea819d51137bb0459ed)]:
  - @kurajs/ctrlk@0.0.3

## 0.0.43

### Patch Changes

- [#51](https://github.com/kurajs/kura/pull/51) [`918d857`](https://github.com/kurajs/kura/commit/918d85764d4f307253ac7cee96ecd341dfaa421c) Thanks [@linyiru](https://github.com/linyiru)! - Better keyword typeahead — prefix matching + navigation boost.

  - **Prefix (`@kurajs/search`)**: `Bm25.search` gains `prefixLast` (+ `minPrefix`/`maxExpand` guards) — the last query token matches every indexed term starting with it, so a partially-typed word ("feis") finds the full term ("feishu"). BM25 matched whole tokens only, so non-English proper nouns returned nothing until fully typed. Earlier tokens stay exact.
  - **Nav boost (`@kurajs/docs`)**: a SINGLE-word query whose prefix names a page/section (title/slug tier > heading tier) lifts it above docs that merely mention the term — turning search into fast go-to-page navigation. Gated to single-word queries, so multi-word content search is unchanged (benchmarked: navigation S@1 28%→70%, content queries byte-identical).

  Exposed via `SearchOptions.prefix` / `navBoost`; enabled for static client-side search (which also drops its debounce 120→30 ms, since each keystroke is an in-memory query). Hybrid/submit search is unaffected (exact terms).

- Updated dependencies [[`918d857`](https://github.com/kurajs/kura/commit/918d85764d4f307253ac7cee96ecd341dfaa421c)]:
  - @kurajs/search@0.0.2

## 0.0.42

### Patch Changes

- [#49](https://github.com/kurajs/kura/pull/49) [`41de369`](https://github.com/kurajs/kura/commit/41de3698d6fb85e40f5c638a9833097d841c69a4) Thanks [@linyiru](https://github.com/linyiru)! - Client-side BM25 search on static builds. On a static/github-pages target there's no server to answer `/search.json?q=…`, so search was non-functional on SSG. The search route now ships the doc corpus in `/search.json`, and the ⌘K palette builds the pure-JS `Bm25` index in-browser and queries it locally — no server, no model, with term highlighting and heading-anchored deep links. The engine is a dynamic import (a lazy ~4 KB-gzipped chunk loaded on first search), so server targets that query per request never bundle it.

## 0.0.41

### Patch Changes

- [#48](https://github.com/kurajs/kura/pull/48) [`3453c25`](https://github.com/kurajs/kura/commit/3453c251e01437220b7916502d9ee13bfa16856f) Thanks [@linyiru](https://github.com/linyiru)! - Add `fromKuraToml()` — normalize a parsed `kura.toml` into a `KuraConfig`. This lets a project be configured with a declarative `kura.toml` (idiomatic for non-JS repos) instead of `kura.config.ts`. Renames the snake_case keys, defaults the `<title>` template to `"{page} - {site name}"`, and default-mounts the repo's `./docs` at the site root when no `[[content.sources]]` are declared.

## 0.0.40

### Patch Changes

- [`c25b8d8`](https://github.com/kurajs/kura/commit/c25b8d84c69b7d7fb1b124eeaa2d8c5499813b97) Thanks [@linyiru](https://github.com/linyiru)! - Virtual navigation (`config.nav`): group FLAT doc slugs into on-screen tabs + sidebar groups
  purely by config — no folders, no slug prefixes, files never moved.

  Declare `nav.tabs` (the tab bar) and `nav.groups` (each an ordered list of doc slugs); a page is
  a bare slug (label = its H1) or `{ slug, title }` for a shorter sidebar label. A group with no
  `pages` auto-fills from the docs subfolder of the same name. URLs stay flat (`/discord`), so
  repo-relative `.md` cross-links resolve by exact slug — no basename ambiguity from grouping. Title
  overrides flow to the sidebar, pager, and page `<title>` from one source (no front-matter injected).

## 0.0.39

### Patch Changes

- [`9f24a5c`](https://github.com/kurajs/kura/commit/9f24a5cd2113a37c965b00b9a8c8e8fa0c190cf0) Thanks [@linyiru](https://github.com/linyiru)! - Rewrite in-content Markdown cross-links to the target doc's real URL.

  Authors write repo-relative `[x](other.md)` links between docs; previously these rendered
  verbatim and resolved against the current page URL (→ 404). Now each `.md` link is matched to
  a doc (by slug, else basename) and rewritten to that doc's URL — carrying the docs mount, locale
  prefix, and deploy subpath, with any `#anchor` preserved. External / non-`.md` / unresolved links
  are left untouched.

## 0.0.38

### Patch Changes

- [#39](https://github.com/kurajs/kura/pull/39) [`fb3f5a6`](https://github.com/kurajs/kura/commit/fb3f5a650ad954954ffee98a1d2cb81d9048e740) Thanks [@linyiru](https://github.com/linyiru)! - Add a GitHub Pages (static) deploy target.

  Set `deploy: { target: "github-pages", basePath: "/<project>" }` in `kura.config.ts`
  to build a fully prerendered static site into `dist/static/` — no server, deployable
  to GitHub Pages or any file host.

  - Maps to June's built-in static target; the deploy subpath becomes June's `basePath`
    so assets + links resolve under a project subpath.
  - `docRoute.staticPaths` enumerates every doc page (× locale) so the dynamic docs
    route prerenders to one HTML file each; sidebar/pager/tab/search links carry the
    deploy subpath.
  - On a static target the dynamic OG image route is omitted and `og:image` is dropped
    (no server to render it). Requires `@junejs/core` ≥ 0.0.49 / `@junejs/server` ≥ 0.0.54.

## 0.0.37

### Patch Changes

- [#33](https://github.com/kurajs/kura/pull/33) [`7027dbc`](https://github.com/kurajs/kura/commit/7027dbcd2c3aa0d374b7d832256438224ec5ffc7) Thanks [@linyiru](https://github.com/linyiru)! - Docs-as-code: `content.sources` in kura.config.ts

  Docs no longer have to live under `content/docs/`. Point Kura at the repo's existing
  directories — `docs/`, `schema/`, `examples/` — and they feed the site directly, no copy and
  no sync step:

  ```ts
  export default defineKura({
    content: {
      sources: [
        { dir: "../docs" }, // merges into the docs collection
        { dir: "../schema", mount: "schema" }, // pages at /docs/schema/…
      ],
    },
  });
  ```

  - Sources are forwarded to June's `content.sources` (requires @junejs/server ≥0.0.51 /
    @junejs/cli ≥0.0.50 — dependency ranges bumped), which merges their entries into
    `app/_content.ts` at `june gen`, with the same `<dir>/<locale>/` mirror layout per source.
  - `kura index` extends its own walks over the same trees: meta.json nav (mounted keys
    prefixed; the root meta's tabs may reference a mount), lastUpdated git dates
    (mount-prefixed slugs; a source's README dates the mount page), and locale discovery
    (a translated external docs/ lights up its locale in the search index + MDX buckets).
  - Sources participate in the content hash, so changing them forces a rebuild.
  - Keep `sources` a flat array/object literal — `kura index` reads the config as text (it
    never executes user config).

- [#32](https://github.com/kurajs/kura/pull/32) [`8aa27f3`](https://github.com/kurajs/kura/commit/8aa27f3be09e107c329ff8e60350cb2b20028075) Thanks [@linyiru](https://github.com/linyiru)! - Highlight `hcl` fences, and make the shiki language list extensible via `highlight.langs`

  `hcl` (Terraform / HashiCorp config) is now in the curated syntax-highlighting set, so those
  fences get real dual-theme highlighting instead of falling back to plain text.

  Projects can also extend the set from `kura.config.ts`:

  ```ts
  export default defineConfig({
    highlight: { langs: ["hcl", "dockerfile", "kotlin"] }, // any shiki-bundled grammar name
  });
  ```

  `kura index` reads `highlight.langs` as text (config is never executed at build), merges it onto the
  curated base list, and loads the extra grammars lazily via shiki's `loadLanguage`. A langs change
  participates in the content hash, so switching it forces a rebuild. An unknown grammar name makes the
  build fail loudly.

## 0.0.36

### Patch Changes

- [#28](https://github.com/kurajs/kura/pull/28) [`f251e41`](https://github.com/kurajs/kura/commit/f251e4192937cb9780da85e538bf83c3a651ca1b) Thanks [@linyiru](https://github.com/linyiru)! - Bump @momiji-rs/sparkdown to ^0.0.6

  Picks up sparkdown's wasm input-decode perf work (str::from_utf8 fast-path, TextEncoder.encodeInto
  straight into wasm memory) on the shared entry the CommonMark (`markdown: "commonmark"` / `--commonmark`)
  render path uses. v0.0.6's headline `/mdast` subpath is not used by Kura. Verified the `/gfm` `toHtmlSync`
  HTML output is byte-for-byte identical to 0.0.4 across a headings/lists/tasklists/tables/code-fence/
  autolink/escaping corpus, so rendered docs are unchanged.

- [#29](https://github.com/kurajs/kura/pull/29) [`caecbcf`](https://github.com/kurajs/kura/commit/caecbcf1ccb0a39357478e24c0cf55398858fc72) Thanks [@linyiru](https://github.com/linyiru)! - TOC: include h4 and de-duplicate repeated heading anchors

  `processHtml` now injects ids into and lists `h4` headings (previously only h2/h3), and de-duplicates
  repeated heading slugs github-slugger style — the first use keeps the bare slug, later ones get `-1`,
  `-2`, …. Before this, two headings with the same text produced the same `id`, so in-page anchor links
  and scroll-spy collided on the first one. A heading that slugifies to empty (emoji/punctuation only)
  now falls back to `section` instead of `id=""`. The right-hand TOC indents h4 one level deeper than h3.

  The id logic is extracted into a shared `createSlugger()` used by both the renderer (`processHtml`) and
  the search indexer (`splitByHeadings`), which now also splits on h4 — so search deep-links resolve to
  the exact rendered anchor, including for repeated headings and h4 sections.

## 0.0.35

### Patch Changes

- [#26](https://github.com/kurajs/kura/pull/26) [`2cdaa76`](https://github.com/kurajs/kura/commit/2cdaa762d65ebee030977d17dc4cf3d6efdef308) Thanks [@linyiru](https://github.com/linyiru)! - Fix OG images for nested doc pages, the home card, and emit canonical links

  The OG route was generated as single-segment `og/[slug]`, so `/og/sdk.png` worked but the nested URLs
  that doc meta tags actually emit — `/og/getting-started/sdk.png` — 404'd (most real docs are nested).
  The home page emitted a broken `/og/.png`, and no `<link rel="canonical">` was output at all.

  - The CLI now generates the OG route as a catch-all `og/[[...slug]]/route.ts`, and the handler reads
    the joined slug via `normalizeOgSlug` (e.g. `"getting-started/sdk.png"` → `"getting-started/sdk"`).
    June delivers a `[[...slug]]` param joined by `/`, so nested OG URLs resolve. The stale single-segment
    `og/[slug]` from a prior version is removed on `kura dev`/`build`.
  - The home page's OG URL is now `/og/index.png` (a sentinel the handler maps back to the root doc),
    never `/og/.png`.
  - `metadata` now emits `canonical` (June renders `<link rel="canonical">`) — `siteUrl` + the page's
    `basePath`-aware path, trailing slash trimmed. Requires `siteUrl` to be set, like `og:image`.

  The OG URL/slug and canonical logic is extracted to pure helpers in `nav.ts` (`ogImageUrl`,
  `normalizeOgSlug`, `canonicalUrl`) and unit-tested, including the contract that the meta URL
  round-trips back to the doc slug through the route handler.

## 0.0.34

### Patch Changes

- [#24](https://github.com/kurajs/kura/pull/24) [`2cfd435`](https://github.com/kurajs/kura/commit/2cfd4351ef8316f03ebbfcf7c3b60f95e5eb5c1f) Thanks [@linyiru](https://github.com/linyiru)! - Honor `basePath` when generating the docs route, not just the links

  `basePath` drove the generated links (sidebar, pager, tabs, search, `.md`) but the CLI hardcoded the
  docs route at `.june/routes/docs/[[...slug]]`, so any non-default `basePath` produced links that
  pointed nowhere. Setting `basePath: ""` made every sidebar link resolve to `/getting-started` while
  the page still lived at `/docs/getting-started` — a 404 on every internal link.

  `kura dev`/`build` now read `basePath` from `kura.config.ts` (as text — your config is never executed)
  and emit the catch-all route at the matching subtree: `""` → `.june/routes/[[...slug]]` (site root),
  `"/docs"` → `.june/routes/docs/[[...slug]]` (unchanged default), `"/guide"` →
  `.june/routes/guide/[[...slug]]`, nested prefixes too. A docs route left behind by a previous
  `basePath` is pruned so the old URLs stop resolving. June ties URLs to disk layout (it has no
  route-prefix config), so this is the level the fix belongs at. The misleading "affects links only"
  note in the `basePath` doc and the scaffold's `kura.config.ts` comment are corrected.

## 0.0.33

### Patch Changes

- [#22](https://github.com/kurajs/kura/pull/22) [`6950cea`](https://github.com/kurajs/kura/commit/6950cea8c0fb65fa53b1e8f3b5cb65d39c909bf3) Thanks [@linyiru](https://github.com/linyiru)! - Render `--commonmark` mode with sparkdown-gfm (wasm) + shiki

  CommonMark mode (`markdown: "commonmark"` / `kura build --commonmark`) now renders via the
  `@momiji-rs/sparkdown/gfm` WebAssembly parser instead of `@mdx-js` `format:"md"`, then highlights code
  blocks with the same shiki highlighter the MDX path uses — so both modes get identical build-time,
  dual-theme highlighting. CommonMark-strict by construction: a literal `{…}` stays text (no MDX
  expression footgun, and zero compile failures → no silent page drops), GFM (tables/strikethrough/
  task-lists/autolinks) renders, headings stay bare (Kura's anchor post-processor depends on this), and
  an unknown code language falls back to plain text instead of throwing. MDX mode is unchanged.

## 0.0.32

### Patch Changes

- [#20](https://github.com/kurajs/kura/pull/20) [`7843732`](https://github.com/kurajs/kura/commit/7843732def49f6b814912be3d19acd881e99eb9f) Thanks [@linyiru](https://github.com/linyiru)! - Add an optional "Last updated on" date per doc page

  Opt in with `lastUpdated: true` in `kura.config.ts` (**default off**). `kura index` then captures each
  doc's last git commit date and freezes it to `app/_dates.ts`; `DocBody` renders a localized
  `Last updated on <date>` line (a frontmatter `lastUpdated:` overrides the git date per page). The date
  is formatted with `Intl.DateTimeFormat` pinned to UTC, so it's stable across build/viewer timezones.

  Notes: the build must run inside a git repo with history — in CI set the checkout to `fetch-depth: 0`
  (a shallow clone has no dates, so the line is simply omitted; it never fails the build). `app/_dates.ts`
  is always generated (empty `{}` when off) so the wiring imports it unconditionally.

## 0.0.31

### Patch Changes

- [#18](https://github.com/kurajs/kura/pull/18) [`8db26da`](https://github.com/kurajs/kura/commit/8db26da29b912db91d16a799ea324b239926c7c2) Thanks [@linyiru](https://github.com/linyiru)! - Fix `kura build --no-embed` on a semantic-search app

  `--no-embed` deleted `app/_index.ts`, but a semantic-search app's `kura.config.ts` still
  `import { INDEX_B64 } from "./app/_index"` — so the build failed with `Cannot find module './app/_index'`.
  `--no-embed` now writes an empty stub (`INDEX_B64 = ""`) instead of deleting, the config decodes `""`
  to `undefined` (no index), and the search treats empty index bytes as no-index — running keyword-only,
  or building the index lazily at runtime if an embedder is configured.

## 0.0.30

### Patch Changes

- [#14](https://github.com/kurajs/kura/pull/14) [`fb697ce`](https://github.com/kurajs/kura/commit/fb697cebc76b4f7db5774b42a39c265b1d90013c) Thanks [@linyiru](https://github.com/linyiru)! - Add a CommonMark content mode and a strict build flag for MDX

  - `markdown: "commonmark"` (kura.config.ts) or `kura build --commonmark` renders content as plain CommonMark — no MDX/JSX parsing, so a literal `{…}` is text rather than an MDX expression that silently drops the whole page (a literal `<tag>` is still raw HTML — escape it). Opt in for prose-only docs that don't use the curated components.
  - `kura build --strict` fails the build when any page falls back from MDX to plain markdown, so CI catches the silent drop instead of the author discovering it in production.
