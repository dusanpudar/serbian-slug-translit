<div align="center">

<img src=".github/assets/header.svg" width="880" alt="dusan@pudar.me terminal preview for serbian-slug-translit">

<br><br>

[![GitHub Repo](https://img.shields.io/badge/github-serbian--slug--translit-c5f467?style=for-the-badge&labelColor=17191c&logo=github&logoColor=c5f467)](https://github.com/dusanpudar/serbian-slug-translit)
[![CI](https://img.shields.io/github/actions/workflow/status/dusanpudar/serbian-slug-translit/ci.yml?branch=main&style=for-the-badge&labelColor=17191c&color=c5f467&label=tests)](https://github.com/dusanpudar/serbian-slug-translit/actions/workflows/ci.yml)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-c5f467?style=for-the-badge&labelColor=17191c)](package.json)
[![Built by pudar.me](https://img.shields.io/badge/built%20by-pudar.me-c5f467?style=for-the-badge&labelColor=17191c)](https://pudar.me/)

</div>

---

## `$ cat features.md`

```diff
+ Zero runtime dependencies — dual ESM + CommonJS + TypeScript (.d.ts)
+ Smart Cyrillic → Latin digraphs (Љубљана → Ljubljana, ЉУБЉАНА → LJUBLJANA)
+ Latin → Cyrillic with non-digraph exceptions (injekcija, konjugacija, nadživeti, podžanr)
+ HTML-safe transliteration (preserveHtml: true keeps <tags> and &entities; intact)
+ SEO slugify() for both scripts (đ → dj, č/ć → c, š → s, ž → z)
+ detectScript() helper returning "cyrillic" | "latin" | "mixed" | "neutral"
```

## `$ cat usage.mjs`

```js
import { toLatin, toCyrillic, slugify, detectScript } from "serbian-slug-translit";

toLatin("Љубљана, Ђорђе и Шумадија");
// => "Ljubljana, Đorđe i Šumadija"

toCyrillic("Čestitamo, Đorđe! (injekcija)");
// => "Честитамо, Ђорђе! (инјекција)"

slugify("Ђурђевдан у Београду 2026!");
// => "djurdjevdan-u-beogradu-2026"

detectScript("Београд");
// => "cyrillic"
```

### Options

- `toLatin(input, { preserveHtml })` — keeps HTML tags and entities untouched when `preserveHtml: true`
- `toCyrillic(input, { preserveHtml, convertDj })` — optionally converts `dj` / `Dj` / `DJ` to `ђ` / `Ђ`
- `slugify(input, { separator, lowercase, dj, maxLength })` — customize separator (`"-"`), `đ` mapping (`"dj"` or `"d"`), and max length
- `detectScript(input)` — returns `"cyrillic" | "latin" | "mixed" | "neutral"`

## `$ tree`

```text
serbian-slug-translit/
├── .github/
│   ├── assets/header.svg       # animated terminal header
│   └── workflows/ci.yml        # Node 20 & 22 test workflow
├── dist/
│   ├── index.mjs               # ES module build
│   ├── index.cjs               # CommonJS build
│   └── index.d.ts              # TypeScript declarations
├── scripts/
│   └── build.js                # generates ESM, CJS, and .d.ts into dist/
├── src/
│   ├── index.mjs               # core transliteration, slugify & script detection
│   └── index.d.ts              # TypeScript types
├── test/
│   └── index.test.js           # Node test runner suite (6 tests)
├── CHANGELOG.md
├── LICENSE                     # MIT
└── package.json
```

## `$ npm test`

```bash
npm install serbian-slug-translit
npm test
```

---

<sub>Built and maintained by <a href="https://pudar.me/">Dušan Pudar</a>, Web / Frontend Developer from Belgrade.</sub>
