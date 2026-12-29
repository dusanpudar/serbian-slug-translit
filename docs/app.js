import {
  toLatin,
  toCyrillic,
  slugify,
  detectScript,
} from "./serbian-slug-translit.mjs";

const inputEl = document.getElementById("input-text");
const scriptLabelEl = document.getElementById("script-label");
const charCountEl = document.getElementById("char-count");
const outLatinEl = document.getElementById("out-latin");
const outCyrillicEl = document.getElementById("out-cyrillic");
const outSlugEl = document.getElementById("out-slug");
const liveCodeEl = document.getElementById("live-code");

const optPreserveHtml = document.getElementById("opt-preserve-html");
const optConvertDj = document.getElementById("opt-convert-dj");
const optMaxLength = document.getElementById("opt-max-length");

let currentDj = "dj";
let currentSeparator = "-";
let currentRawCode = "";

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function tok(cls, text) {
  return `<span class="${cls}">${escapeHtml(text)}</span>`;
}

function render() {
  const value = inputEl.value;
  const preserveHtml = optPreserveHtml.checked;
  const convertDj = optConvertDj.checked;
  const maxLength = Math.max(0, Number.parseInt(optMaxLength.value || "0", 10) || 0);

  const script = detectScript(value);
  scriptLabelEl.textContent = script;
  scriptLabelEl.dataset.script = script;
  charCountEl.textContent = String(value.length);

  outLatinEl.textContent = toLatin(value, { preserveHtml });
  outCyrillicEl.textContent = toCyrillic(value, { preserveHtml, convertDj });
  outSlugEl.textContent = slugify(value, {
    separator: currentSeparator,
    dj: currentDj,
    maxLength,
  });

  renderCodeSnippet(value, {
    preserveHtml,
    convertDj,
    dj: currentDj,
    separator: currentSeparator,
    maxLength,
  });

  syncActiveIndicators(value);
}

function renderCodeSnippet(value, opts) {
  const escaped = JSON.stringify(value.length > 44 ? value.slice(0, 44) + "..." : value);
  const latinOpt = opts.preserveHtml ? ", { preserveHtml: true }" : "";

  const cyrFlags = [];
  if (opts.preserveHtml) cyrFlags.push("preserveHtml: true");
  if (opts.convertDj) cyrFlags.push("convertDj: true");
  const cyrOpt = cyrFlags.length ? `, { ${cyrFlags.join(", ")} }` : "";

  const slugFlags = [];
  if (opts.separator !== "-") slugFlags.push(`separator: ${JSON.stringify(opts.separator)}`);
  if (opts.dj !== "dj") slugFlags.push(`dj: ${JSON.stringify(opts.dj)}`);
  if (opts.maxLength > 0) slugFlags.push(`maxLength: ${opts.maxLength}`);
  const slugOpt = slugFlags.length ? `, { ${slugFlags.join(", ")} }` : "";

  currentRawCode =
`import {
  toLatin,
  toCyrillic,
  slugify,
} from "serbian-slug-translit";

const text = ${escaped};

toLatin(text${latinOpt});
toCyrillic(text${cyrOpt});
slugify(text${slugOpt});`;

  const formatCall = (fnName, optStr) =>
    `${tok("tok-fn", fnName)}${tok("tok-pun", "(")}text${optStr ? tok("tok-pun", optStr) : ""}${tok("tok-pun", ");")}`;

  liveCodeEl.innerHTML = [
    `${tok("tok-kw", "import")} ${tok("tok-pun", "{")}`,
    `  toLatin${tok("tok-pun", ",")}`,
    `  toCyrillic${tok("tok-pun", ",")}`,
    `  slugify${tok("tok-pun", ",")}`,
    `${tok("tok-pun", "}")} ${tok("tok-kw", "from")} ${tok("tok-str", '"serbian-slug-translit"')}${tok("tok-pun", ";")}`,
    "",
    `${tok("tok-kw", "const")} text ${tok("tok-pun", "=")} ${tok("tok-str", escaped)}${tok("tok-pun", ";")}`,
    "",
    formatCall("toLatin", latinOpt),
    formatCall("toCyrillic", cyrOpt),
    formatCall("slugify", slugOpt),
  ].join("\n");
}

function syncActiveIndicators(value) {
  document.querySelectorAll(".tab-btn[data-preset]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.preset === value);
  });
  document.querySelectorAll(".rule-row[data-preset]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.preset === value);
  });
}

function loadPreset(text) {
  inputEl.value = text;
  optPreserveHtml.checked = text.includes("<") && text.includes(">");
  optConvertDj.checked = text === "Djordje";
  render();
  inputEl.focus();
}

inputEl.addEventListener("input", render);

[optPreserveHtml, optConvertDj, optMaxLength].forEach((el) => {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
});

function stepMaxLength(delta) {
  const current = Math.max(0, Number.parseInt(optMaxLength.value || "0", 10) || 0);
  const next = Math.min(200, Math.max(0, current + delta));
  optMaxLength.value = String(next);
  render();
}

document.getElementById("step-dec").addEventListener("click", () => stepMaxLength(-1));
document.getElementById("step-inc").addEventListener("click", () => stepMaxLength(1));

document.querySelectorAll("[data-dj]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentDj = btn.dataset.dj;
    document.querySelectorAll("[data-dj]").forEach((b) => b.classList.toggle("is-active", b === btn));
    render();
  });
});

document.querySelectorAll("[data-sep]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSeparator = btn.dataset.sep;
    document.querySelectorAll("[data-sep]").forEach((b) => b.classList.toggle("is-active", b === btn));
    render();
  });
});

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => loadPreset(btn.dataset.preset || ""));
});

document.getElementById("clear-btn").addEventListener("click", () => {
  loadPreset("");
});

async function copyText(text, onSuccess) {
  try {
    await navigator.clipboard.writeText(text);
    onSuccess();
  } catch {
    // Clipboard API requires HTTPS or localhost
  }
}

document.getElementById("copy-install").addEventListener("click", () => {
  const pill = document.getElementById("copy-install");
  const state = document.getElementById("install-state");
  copyText("npm install @dusanpudar/serbian-slug-translit", () => {
    pill.classList.add("copied");
    state.textContent = "Copied";
    setTimeout(() => {
      pill.classList.remove("copied");
      state.textContent = "Copy";
    }, 1400);
  });
});

function bindCopyLabel(btn, getText) {
  const label = btn.querySelector("span") || btn;
  btn.addEventListener("click", () => {
    copyText(getText(), () => {
      const original = label.textContent;
      label.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(() => {
        label.textContent = original;
        btn.classList.remove("copied");
      }, 1200);
    });
  });
}

document.querySelectorAll("[data-copy]").forEach((btn) => {
  bindCopyLabel(btn, () => {
    const target = document.getElementById(btn.dataset.copy);
    return target ? target.textContent || "" : "";
  });
});

bindCopyLabel(document.getElementById("copy-code-btn"), () => currentRawCode);

render();
