import {
  toLatin,
  toCyrillic,
  slugify,
  detectScript,
} from "./serbian-slug-translit.mjs";

const inputEl = document.getElementById("input-text");
const scriptBadgeEl = document.getElementById("script-badge");
const outLatinEl = document.getElementById("out-latin");
const outCyrillicEl = document.getElementById("out-cyrillic");
const outSlugEl = document.getElementById("out-slug");

const optPreserveHtml = document.getElementById("opt-preserve-html");
const optConvertDj = document.getElementById("opt-convert-dj");
const optDj = document.getElementById("opt-dj");
const optSeparator = document.getElementById("opt-separator");
const optMaxLength = document.getElementById("opt-max-length");

function render() {
  const value = inputEl.value;
  const preserveHtml = optPreserveHtml.checked;
  const convertDj = optConvertDj.checked;
  const dj = optDj.value === "d" ? "d" : "dj";
  const separator = optSeparator.value || "-";
  const maxLength = Math.max(0, Number.parseInt(optMaxLength.value || "0", 10) || 0);

  const script = detectScript(value);
  scriptBadgeEl.textContent = script;
  scriptBadgeEl.dataset.script = script;

  outLatinEl.textContent = toLatin(value, { preserveHtml });
  outCyrillicEl.textContent = toCyrillic(value, { preserveHtml, convertDj });
  outSlugEl.textContent = slugify(value, { separator, dj, maxLength });
}

inputEl.addEventListener("input", render);
[optPreserveHtml, optConvertDj, optDj, optSeparator, optMaxLength].forEach((el) => {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
});

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    inputEl.value = btn.dataset.preset || "";
    optPreserveHtml.checked = inputEl.value.includes("<") && inputEl.value.includes(">");
    render();
    inputEl.focus();
  });
});

document.getElementById("clear-btn").addEventListener("click", () => {
  inputEl.value = "";
  render();
  inputEl.focus();
});

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent || "");
      const original = btn.textContent;
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1200);
    } catch {
      btn.textContent = "Failed";
    }
  });
});

render();
