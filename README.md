<div align="center">

<img src=".github/assets/header.svg" width="880" alt="serbian-slug-translit live terminal demo: toLatin, toCyrillic, slugify">

<br><br>

[![GitHub Repo](https://img.shields.io/badge/github-serbian--slug--translit-c5f467?style=for-the-badge&labelColor=17191c&logo=github&logoColor=c5f467)](https://github.com/dusanpudar/serbian-slug-translit)
[![Live Playground](https://img.shields.io/badge/live%20demo-playground-c5f467?style=for-the-badge&labelColor=17191c)](https://dusanpudar.github.io/serbian-slug-translit/)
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

## `$ cat examples.md`

| Function | Input | Output |
|---|---|---|
| `toLatin` | `Љубљана, Ђорђе, ЉУБЉАНА` | `Ljubljana, Đorđe, LJUBLJANA` |
| `toCyrillic` | `injekcija, nadživeti, podžanr` | `инјекција, надживети, поджанр` |
| `toCyrillic` (`convertDj: true`) | `Djordje` | `Ђорђе` |
| `toLatin` (`preserveHtml: true`) | `<p>Здраво &amp; Београд</p>` | `<p>Zdravo &amp; Beograd</p>` |
| `slugify` | `Ђурђевдан у Београду 2026!` | `djurdjevdan-u-beogradu-2026` |
| `slugify` (`dj: "d"`) | `Đorđe` | `dorde` |
| `detectScript` | `Београд / Belgrade` | `mixed` |

## `$ cat api.d.ts`

```ts
export function toLatin(
  input: string,
  options?: { preserveHtml?: boolean }
): string;

export function toCyrillic(
  input: string,
  options?: { preserveHtml?: boolean; convertDj?: boolean }
): string;

export function slugify(
  input: string,
  options?: {
    separator?: string; // default: "-"
    lowercase?: boolean; // default: true
    dj?: "dj" | "d"; // default: "dj"
    maxLength?: number; // default: 0 (unlimited)
  }
): string;

export function detectScript(
  input: string
): "cyrillic" | "latin" | "mixed" | "neutral";
```

## `$ tree`

```text
serbian-slug-translit/
├── .github/
│   ├── assets/header.svg       # animated terminal demo
│   └── workflows/ci.yml        # Node 20 & 22 test workflow
├── dist/
│   ├── index.mjs               # ES module build
│   ├── index.cjs               # CommonJS build
│   └── index.d.ts              # TypeScript declarations
├── docs/
│   ├── index.html              # interactive HTML/CSS/JS live playground
│   ├── style.css               # dark terminal theme
│   ├── app.js                  # browser bindings & presets
│   └── serbian-slug-translit.mjs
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