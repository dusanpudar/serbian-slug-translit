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

function render() {
  const value = inputEl.value;
  const preserveHtml = optPreserveHtml.checked;
  const convertDj = optConvertDj.checked;
  const maxLength = Math.max(0, Number.parseInt(optMaxLength.value || "0", 10) || 0);

  scriptLabelEl.textContent = detectScript(value);
  charCountEl.textContent = String(value.length);

  outLatinEl.textContent = toLatin(value, { preserveHtml });
  outCyrillicEl.textContent = toCyrillic(value, { preserveHtml, convertDj });
  outSlugEl.textContent = slugify(value, {
    separator: currentSeparator,
    dj: currentDj,
    maxLength,
  });

  renderCodeSnippet(value, { preserveHtml, convertDj, dj: currentDj, separator: currentSeparator, maxLength });
}

function renderCodeSnippet(value, opts) {
  const escaped = JSON.stringify(value.length > 48 ? value.slice(0, 48) + "..." : value);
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

  liveCodeEl.textContent =
`import {
  toLatin,
  toCyrillic,
  slugify,
} from "serbian-slug-translit";

const text = ${escaped};

toLatin(text${latinOpt});
toCyrillic(text${cyrOpt});
slugify(text${slugOpt});`;
}

function loadPreset(text, activeBtn) {
  inputEl.value = text;
  optPreserveHtml.checked = text.includes("<") && text.includes(">");
  optConvertDj.checked = text === "Djordje";

  document.querySelectorAll(".tab-btn[data-preset]").forEach((btn) => {
    btn.classList.toggle("is-active", btn === activeBtn);
  });

  render();
  inputEl.focus();
}

inputEl.addEventListener("input", () => {
  document.querySelectorAll(".tab-btn[data-preset]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.preset === inputEl.value);
  });
  render();
});

[optPreserveHtml, optConvertDj, optMaxLength].forEach((el) => {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
});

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
  btn.addEventListener("click", () => loadPreset(btn.dataset.preset || "", btn));
});

document.getElementById("clear-btn").addEventListener("click", () => {
  loadPreset("", null);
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
  copyText("npm install serbian-slug-translit", () => {
    pill.classList.add("copied");
    state.textContent = "Copied";
    setTimeout(() => {
      pill.classList.remove("copied");
      state.textContent = "Copy";
    }, 1400);
  });
});

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.copy);
    if (!target) return;
    copyText(target.textContent || "", () => {
      const original = btn.textContent;
      btn.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1200);
    });
  });
});

render();