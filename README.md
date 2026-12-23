<div align="center">

<img src=".github/assets/header.svg" width="880" alt="serbian-slug-translit preview showing toLatin, toCyrillic, and slugify">

# serbian-slug-translit

**Zero-dependency Serbian Cyrillic ↔ Latin transliterator and SEO slug generator.**

A pure JavaScript module with TypeScript declarations for bidirectional Serbian script conversion, context-aware digraph casing, non-digraph prefix exceptions, HTML preservation, and SEO-friendly URL slug generation.

[![CI](https://github.com/dusanpudar/serbian-slug-translit/actions/workflows/ci.yml/badge.svg?style=flat-square)](https://github.com/dusanpudar/serbian-slug-translit/actions/workflows/ci.yml)
![Runtime dependencies: 0](https://img.shields.io/badge/runtime%20dependencies-0-c5f467?labelColor=17191c&style=flat-square)
![TypeScript types included](https://img.shields.io/badge/types-included-c5f467?labelColor=17191c&style=flat-square)
![License: MIT](https://img.shields.io/badge/license-MIT-f3f4f2?labelColor=17191c&style=flat-square)

[Live Playground](https://pudar.me/serbian-slug-translit/) · [Changelog](./CHANGELOG.md) · [Security Policy](./SECURITY.md)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Previews](#previews)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [License & Credits](#license--credits)

## Overview

`serbian-slug-translit` solves the edge cases of naive character-by-character Serbian transliteration. It handles all-caps vs. title-case digraphs (`ЉУБЉАНА` → `LJUBLJANA` vs. `Љубљана` → `Ljubljana`), compound-word prefix exceptions (`injekcija`, `nadživeti`, `podžanr`), and HTML tag/entity preservation.

It works in both Node.js and modern browsers without runtime dependencies.

## Features

- **Smart Cyrillic ↔ Latin conversion:** Handles `lj`, `nj`, and `dž` digraph casing accurately and preserves non-digraph prefixes (`injekcija` → `инјекција`, `nadživeti` → `надживети`).
- **HTML-safe mode:** `preserveHtml: true` transliterates visible text while leaving HTML tags, attributes, and entities untouched.
- **SEO slug generator:** `slugify()` normalizes both Cyrillic and Latin strings (`đ` → `dj` or `d`, `č/ć` → `c`, `š` → `s`, `ž` → `z`) with configurable separators and `maxLength`.
- **Script detection:** `detectScript()` classifies input as `"cyrillic"`, `"latin"`, `"mixed"`, or `"neutral"`.
- **Dual package + types:** Ships ESM (`dist/index.mjs`), CommonJS (`dist/index.cjs`), and TypeScript definitions (`dist/index.d.ts`).

## Tech Stack

- **Library:** JavaScript (`ES2022`), TypeScript declarations (`src/index.d.ts`)
- **Build & Testing:** Node.js (`>=18`), `node:test`, custom build script (`scripts/build.js`)
- **CI & Demo:** GitHub Actions (Node 20 & 22), GitHub Pages (`docs/`)

## Previews

| Function | Input | Output |
|---|---|---|
| `toLatin` | `Љубљана, Ђорђе, ЉУБЉАНА` | `Ljubljana, Đorđe, LJUBLJANA` |
| `toCyrillic` | `injekcija, nadživeti, podžanr` | `инјекција, надживети, поджанр` |
| `toCyrillic` (`convertDj: true`) | `Djordje` | `Ђорђе` |
| `toLatin` (`preserveHtml: true`) | `<p>Здраво &amp; Београд</p>` | `<p>Zdravo &amp; Beograd</p>` |
| `slugify` | `Ђурђевдан у Београду 2026!` | `djurdjevdan-u-beogradu-2026` |
| `detectScript` | `Београд / Belgrade` | `mixed` |

## Getting Started

### Prerequisites

- **Node.js** `>=18`

### Installation

```bash
git clone https://github.com/dusanpudar/serbian-slug-translit.git
cd serbian-slug-translit
```

Or install via npm:

```bash
npm install serbian-slug-translit
```

### Usage

```ts
import { toLatin, toCyrillic, slugify, detectScript } from "serbian-slug-translit";

toLatin("ЉУБЉАНА");              // "LJUBLJANA"
toCyrillic("nadživeti");        // "надживети"
slugify("Čačak & Đerdap 2026"); // "cacak-djerdap-2026"
detectScript("Београд");        // "cyrillic"
```

```bash
npm run build    # Build ESM and CommonJS bundles into dist/
npm test         # Build and run node:test suite
```

## Project Structure

```text
serbian-slug-translit/
├── .github/
│   ├── assets/header.svg       Terminal preview graphic
│   └── workflows/              CI and release workflows
├── docs/                       Interactive GitHub Pages playground
├── scripts/
│   └── build.js                Generates dist/ ESM and CJS builds
├── src/
│   ├── index.mjs               Core transliteration, slugify, and detectScript
│   └── index.d.ts              TypeScript type definitions
├── test/
│   └── index.test.js           Automated node:test suite
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE                     MIT License
├── SECURITY.md
└── package.json
```

## License & Credits

Licensed under the [MIT License](./LICENSE).

© [Dušan Pudar](https://pudar.me).

---

Built with care.
