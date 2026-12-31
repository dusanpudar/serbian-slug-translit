const CYR_SINGLE = {
  а: "a", б: "b", в: "v", г: "g", д: "d", ђ: "đ", е: "e", ж: "ž",
  з: "z", и: "i", ј: "j", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", ћ: "ć", у: "u", ф: "f", х: "h",
  ц: "c", ч: "č", ш: "š",
  А: "A", Б: "B", В: "V", Г: "G", Д: "D", Ђ: "Đ", Е: "E", Ж: "Ž",
  З: "Z", И: "I", Ј: "J", К: "K", Л: "L", М: "M", Н: "N", О: "O",
  П: "P", Р: "R", С: "S", Т: "T", Ћ: "Ć", У: "U", Ф: "F", Х: "H",
  Ц: "C", Ч: "Č", Ш: "Š",
};

const CYR_DIGRAPH_LOWER = { љ: "lj", њ: "nj", џ: "dž" };
const CYR_DIGRAPH_TITLE = { Љ: "Lj", Њ: "Nj", Џ: "Dž" };
const CYR_DIGRAPH_UPPER = { Љ: "LJ", Њ: "NJ", Џ: "DŽ" };

const LAT_SINGLE = {
  a: "а", b: "б", v: "в", g: "г", d: "д", đ: "ђ", e: "е", ž: "ж",
  z: "з", i: "и", j: "ј", k: "к", l: "л", m: "м", n: "н", o: "о",
  p: "п", r: "р", s: "с", t: "т", ć: "ћ", u: "у", f: "ф", h: "х",
  c: "ц", č: "ч", š: "ш",
  A: "А", B: "Б", V: "В", G: "Г", D: "Д", Đ: "Ђ", E: "Е", Ž: "Ж",
  Z: "З", I: "И", J: "Ј", K: "К", L: "Л", M: "М", N: "Н", O: "О",
  P: "П", R: "Р", S: "С", T: "Т", Ć: "Ћ", U: "У", F: "Ф", H: "Х",
  C: "Ц", Č: "Ч", Š: "Ш",
};

// Common words/prefixes where n+j or d+ž are pronounced separately, not as њ/џ
const NON_DIGRAPH_PREFIXES = /^(nadživ|odživ|podžanr|predživot|konjug|konjunk|injekc|adjekt)/i;

const isCyrUpper = (ch) => ch >= "А" && ch <= "Ш" || "ЂЈЉЊЋЏ".includes(ch);
const isCyrLower = (ch) => ch >= "а" && ch <= "ш" || "ђјљњћџ".includes(ch);

function mapPreservingHtml(input, transform) {
  const str = String(input ?? "");
  // Keep HTML tags (<...>) and entities (&...;) intact
  return str.replace(/(<[^>]+>|&[a-zA-Z0-9#]+;)|([^<&]+|[<&])/g, (m, html, text) =>
    html ? html : transform(text)
  );
}

/**
 * Convert Serbian Cyrillic text to Serbian Latin.
 * Handles uppercase vs title-case digraphs (e.g. ЉУБЉАНА -> LJUBLJANA, Љубљана -> Ljubljana).
 *
 * @param {string} input
 * @param {{ preserveHtml?: boolean }} [options]
 * @returns {string}
 */
export function toLatin(input, options = {}) {
  const { preserveHtml = false } = options;
  const run = (text) => {
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch in CYR_DIGRAPH_LOWER) {
        out += CYR_DIGRAPH_LOWER[ch];
      } else if (ch in CYR_DIGRAPH_TITLE) {
        const next = text[i + 1] || "";
        const prev = text[i - 1] || "";
        const allCaps = isCyrUpper(next) || (isCyrUpper(prev) && !isCyrLower(next));
        out += allCaps ? CYR_DIGRAPH_UPPER[ch] : CYR_DIGRAPH_TITLE[ch];
      } else {
        out += CYR_SINGLE[ch] ?? ch;
      }
    }
    return out;
  };
  return preserveHtml ? mapPreservingHtml(input, run) : run(String(input ?? ""));
}

/**
 * Convert Serbian Latin text to Serbian Cyrillic.
 * Handles digraphs (lj, nj, dž) and common non-digraph exceptions (e.g. injekcija, konjugacija, nadživeti).
 *
 * @param {string} input
 * @param {{ preserveHtml?: boolean, convertDj?: boolean }} [options]
 * @returns {string}
 */
export function toCyrillic(input, options = {}) {
  const { preserveHtml = false, convertDj = false } = options;
  const run = (text) => {
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const two = text.slice(i, i + 2);
      const lowerTwo = two.toLowerCase();

      const isDigraph =
        lowerTwo === "lj" ||
        lowerTwo === "nj" ||
        lowerTwo === "dž" ||
        (convertDj && lowerTwo === "dj");

      if (isDigraph) {
        // Check if current word starts with a known non-digraph prefix like injekc- / nadživ-
        let wordStart = i;
        while (wordStart > 0 && /[a-zA-ZčćđšžČĆĐŠŽ]/.test(text[wordStart - 1])) wordStart--;
        const wordFromStart = text.slice(wordStart);
        const skipDigraph =
          (lowerTwo === "nj" || lowerTwo === "dž") &&
          NON_DIGRAPH_PREFIXES.test(wordFromStart) &&
          i - wordStart <= 4;

        if (!skipDigraph) {
          const upperFirst = two[0] === two[0].toUpperCase() && two[0] !== two[0].toLowerCase();
          if (lowerTwo === "lj") out += upperFirst ? "Љ" : "љ";
          else if (lowerTwo === "nj") out += upperFirst ? "Њ" : "њ";
          else if (lowerTwo === "dž") out += upperFirst ? "Џ" : "џ";
          else out += upperFirst ? "Ђ" : "ђ";
          i++;
          continue;
        }
      }

      const ch = text[i];
      out += LAT_SINGLE[ch] ?? ch;
    }
    return out;
  };
  return preserveHtml ? mapPreservingHtml(input, run) : run(String(input ?? ""));
}

/**
 * Generate a clean SEO URL slug from Serbian Cyrillic or Latin text.
 * Maps đ -> dj (configurable), č/ć -> c, š -> s, ž -> z.
 *
 * @param {string} input
 * @param {{ separator?: string, lowercase?: boolean, dj?: "dj" | "d", maxLength?: number }} [options]
 * @returns {string}
 */
export function slugify(input, options = {}) {
  const {
    separator = "-",
    lowercase = true,
    dj = "dj",
    maxLength = 0,
  } = options;

  let str = toLatin(String(input ?? ""));
  const djRep = dj === "d" ? "d" : "dj";
  const DJRep = dj === "d" ? "D" : "Dj";

  str = str
    .replace(/đ/g, djRep)
    .replace(/Đ/g, DJRep)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (lowercase) str = str.toLowerCase();

  const sep = typeof separator === "string" ? separator : "-";
  const escapedSep = sep.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  str = str.replace(/[^a-zA-Z0-9]+/g, sep);
  if (escapedSep) {
    str = str.replace(new RegExp(`^${escapedSep}+|${escapedSep}+$`, "g"), "");
  }

  if (maxLength > 0 && str.length > maxLength) {
    str = str.slice(0, maxLength);
    if (escapedSep) {
      str = str.replace(new RegExp(`${escapedSep}+$`, "g"), "");
      for (let len = sep.length - 1; len > 0; len--) {
        if (str.endsWith(sep.slice(0, len))) {
          str = str.slice(0, -len);
          break;
        }
      }
    }
  }

  return str;
}

/**
 * Detect whether a string is predominantly Serbian Cyrillic, Latin, mixed, or neutral.
 *
 * @param {string} input
 * @returns {"cyrillic" | "latin" | "mixed" | "neutral"}
 */
export function detectScript(input) {
  const str = String(input ?? "");
  const cyr = (str.match(/[а-шА-ШђјљњћџЂЈЉЊЋЏ]/g) || []).length;
  const lat = (str.match(/[a-zA-ZčćđšžČĆĐŠŽ]/g) || []).length;
  if (cyr === 0 && lat === 0) return "neutral";
  if (cyr > 0 && lat === 0) return "cyrillic";
  if (lat > 0 && cyr === 0) return "latin";
  return "mixed";
}
