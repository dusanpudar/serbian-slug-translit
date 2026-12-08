# serbian-slug-translit

[![CI](https://github.com/dusanpudar/serbian-slug-translit/actions/workflows/ci.yml/badge.svg)](https://github.com/dusanpudar/serbian-slug-translit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Zero-dependency Serbian Cyrillic ↔ Latin transliterator and SEO slug generator with TypeScript definitions, dual ESM/CJS exports, smart digraph handling, and HTML preservation.

## Features

- **Zero dependencies** — pure ES module + CommonJS + TypeScript `.d.ts`
- **Accurate digraphs** — `Љ/Њ/Џ` smartly convert to `Lj/Nj/Dž` in title case and `LJ/NJ/DŽ` in all-caps (`Љубљана` → `Ljubljana`, `ЉУБЉАНА` → `LJUBLJANA`)
- **Non-digraph Latin exceptions** — handles words like `injekcija`, `konjugacija`, `nadživeti`, `podžanr` (`nj`/`dž` stay separate)
- **HTML-safe** — `preserveHtml: true` skips `<tags>` and `&entities;`
- **SEO `slugify()`** — converts both Cyrillic and Latin Serbian text (`đ → dj`, `č/ć → c`, `š → s`, `ž → z`)
- **`detectScript()`** — detects `"cyrillic"`, `"latin"`, `"mixed"`, or `"neutral"`

## Installation

```bash
npm install serbian-slug-translit
```

## Usage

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

#### `toLatin(input, options?)`
- `preserveHtml?: boolean` — keep HTML tags and entities untouched (default: `false`)

#### `toCyrillic(input, options?)`
- `preserveHtml?: boolean` — keep HTML tags and entities untouched (default: `false`)
- `convertDj?: boolean` — convert `dj` / `Dj` / `DJ` to `ђ` / `Ђ` (default: `false`)

#### `slugify(input, options?)`
- `separator?: string` — word separator (default: `"-"`)
- `lowercase?: boolean` — lowercase output (default: `true`)
- `dj?: "dj" | "d"` — transliteration for `đ` / `Đ` (default: `"dj"`)
- `maxLength?: number` — optional max length without trailing separator (default: `0`, unlimited)

## Development

```bash
npm test
```

## License

[MIT](LICENSE) © [Dušan Pudar](https://pudar.me)
