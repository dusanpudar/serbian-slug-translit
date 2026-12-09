#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");

fs.mkdirSync(DIST, { recursive: true });

const src = fs.readFileSync(path.join(ROOT, "src", "index.mjs"), "utf8");
const dts = fs.readFileSync(path.join(ROOT, "src", "index.d.ts"), "utf8");

// ESM
fs.writeFileSync(path.join(DIST, "index.mjs"), src);

// CJS
const cjs = src.replace(/export function (\w+)/g, "function $1") +
  "\nmodule.exports = { toLatin, toCyrillic, slugify, detectScript };\n";
fs.writeFileSync(path.join(DIST, "index.cjs"), cjs);

// TypeScript definitions
fs.writeFileSync(path.join(DIST, "index.d.ts"), dts);

// Browser copy for GitHub Pages /docs playground
const DOCS = path.join(ROOT, "docs");
fs.mkdirSync(DOCS, { recursive: true });
fs.writeFileSync(path.join(DOCS, "serbian-slug-translit.mjs"), src);

console.log("built dist/index.mjs, dist/index.cjs, dist/index.d.ts, docs/serbian-slug-translit.mjs");