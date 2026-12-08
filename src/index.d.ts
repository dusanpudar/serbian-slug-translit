export interface TranslitOptions {
  /** Keep HTML tags (`<...>`) and HTML entities (`&...;`) untouched. */
  preserveHtml?: boolean;
}

export interface ToCyrillicOptions extends TranslitOptions {
  /** Also convert `dj` / `Dj` / `DJ` digraphs to `ђ` / `Ђ` (default: `false`). */
  convertDj?: boolean;
}

export interface SlugifyOptions {
  /** Word separator character (default: `"-"`). */
  separator?: string;
  /** Lowercase the output slug (default: `true`). */
  lowercase?: boolean;
  /** How to transliterate `đ` / `Đ` (default: `"dj"`). */
  dj?: "dj" | "d";
  /** Optional maximum slug length (default: `0`, unlimited). */
  maxLength?: number;
}

export type ScriptKind = "cyrillic" | "latin" | "mixed" | "neutral";

export function toLatin(input: string, options?: TranslitOptions): string;
export function toCyrillic(input: string, options?: ToCyrillicOptions): string;
export function slugify(input: string, options?: SlugifyOptions): string;
export function detectScript(input: string): ScriptKind;
