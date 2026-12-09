# Contributing to serbian-slug-translit

Thank you for your interest in contributing! This project aims to stay zero-dependency, fast, and predictable for Serbian Cyrillic ↔ Latin transliteration and SEO slug generation.

## Local Setup

Requires **Node.js 18+** (tested on Node 20 and 22 in CI).

```bash
git clone https://github.com/dusanpudar/serbian-slug-translit.git
cd serbian-slug-translit
npm test
```

## Project Structure

- `src/index.mjs` — core transliteration, `slugify()`, and `detectScript()` implementation
- `src/index.d.ts` — TypeScript type definitions
- `scripts/build.js` — generates `dist/index.mjs`, `dist/index.cjs`, and `dist/index.d.ts`
- `test/index.test.js` — unit tests using the built-in `node:test` runner

## Making Changes

1. Create a new branch from `main` (e.g. `fix/digraph-exception` or `feat/new-option`).
2. Keep the package **zero-dependency** — do not add runtime dependencies to `package.json`.
3. Update `src/index.mjs` (and `src/index.d.ts` if the public API changes).
4. Add unit tests in `test/index.test.js` covering both Cyrillic and Latin edge cases.
5. Run `npm test` (this rebuilds `dist/` and runs all tests).
6. Open a Pull Request against `main`.

## Reporting Bugs

When opening a bug report, please include the exact input string, actual output, and expected output so a regression test can be added directly.
