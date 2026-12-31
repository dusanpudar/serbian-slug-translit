import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { toLatin, toCyrillic, slugify, detectScript } from "../dist/index.mjs";

const require = createRequire(import.meta.url);
const cjs = require("../dist/index.cjs");

test("toLatin handles full Serbian Cyrillic alphabet and digraphs", () => {
  assert.equal(toLatin("Љубљана, Њујорк, Џеп"), "Ljubljana, Njujork, Džep");
  assert.equal(toLatin("ЉУБЉАНА, ЊУЈОРК, ЏЕП"), "LJUBLJANA, NJUJORK, DŽEP");
  assert.equal(toLatin("МАЊА"), "MANJA");
  assert.equal(toLatin("Ђорђе Чолић, Шумадија, Жика"), "Đorđe Čolić, Šumadija, Žika");
  assert.equal(toLatin("Азбука: а б в г д ђ е ж з и ј к л љ м н њ о п р с т ћ у ф х ц ч џ ш"),
    "Azbuka: a b v g d đ e ž z i j k l lj m n nj o p r s t ć u f h c č dž š");
});

test("toCyrillic handles digraphs, exceptions, and convertDj option", () => {
  assert.equal(toCyrillic("Ljubljana, Njujork, Džep"), "Љубљана, Њујорк, Џеп");
  assert.equal(toCyrillic("Đorđe Čolić, Šumadija, Žika"), "Ђорђе Чолић, Шумадија, Жика");
  assert.equal(toCyrillic("injekcija, konjugacija, nadživeti, podžanr"), "инјекција, конјугација, надживети, поджанр");
  assert.equal(toCyrillic("Djordje", { convertDj: true }), "Ђорђе");
  assert.equal(toCyrillic("Djordje", { convertDj: false }), "Дјордје");
});

test("preserveHtml keeps tags and entities intact", () => {
  const html = '<p class="lead">Здраво &amp; добродошли у <strong>Београд</strong>!</p>';
  assert.equal(
    toLatin(html, { preserveHtml: true }),
    '<p class="lead">Zdravo &amp; dobrodošli u <strong>Beograd</strong>!</p>'
  );
  const latHtml = '<a href="/beograd">Čestitamo &nbsp; Đorđe</a>';
  assert.equal(
    toCyrillic(latHtml, { preserveHtml: true }),
    '<a href="/beograd">Честитамо &nbsp; Ђорђе</a>'
  );
});

test("slugify generates clean SEO slugs from Cyrillic and Latin", () => {
  assert.equal(slugify("Ђурђевдан у Београду 2026!"), "djurdjevdan-u-beogradu-2026");
  assert.equal(slugify("Čiča Gliša — Šumadijski čaj"), "cica-glisa-sumadijski-caj");
  assert.equal(slugify("Đorđe", { dj: "d" }), "dorde");
  assert.equal(slugify("Pudar Novčanik: Kućne finansije", { separator: "_" }), "pudar_novcanik_kucne_finansije");
  assert.equal(slugify("Veoma dugačak naslov članka", { maxLength: 14 }), "veoma-dugacak");
  assert.equal(slugify("Café Crème"), "cafe-creme");
});

test("slugify handles empty separator, regex-special separators, casing, and empty input", () => {
  assert.equal(slugify("Београд 2026!", { separator: "" }), "beograd2026");
  assert.equal(slugify("Београд 2026!", { separator: "", maxLength: 7 }), "beograd");
  assert.equal(slugify("Београд Нови Сад", { separator: "--", maxLength: 8 }), "beograd");
  assert.equal(slugify("Београд Нови Сад", { separator: "--", maxLength: 9 }), "beograd");
  assert.equal(slugify("Београд 2026!", { separator: "." }), "beograd.2026");
  assert.equal(slugify("Đorđe u Beogradu", { lowercase: false }), "Djordje-u-Beogradu");
  assert.equal(slugify("!!!"), "");
  assert.equal(slugify(null), "");
});

test("detectScript identifies cyrillic, latin, mixed, and neutral", () => {
  assert.equal(detectScript("Београд"), "cyrillic");
  assert.equal(detectScript("Beograd"), "latin");
  assert.equal(detectScript("Београд / Belgrade"), "mixed");
  assert.equal(detectScript("12345 !?"), "neutral");
});

test("CommonJS bundle exports identical functions", () => {
  assert.equal(typeof cjs.toLatin, "function");
  assert.equal(typeof cjs.toCyrillic, "function");
  assert.equal(typeof cjs.slugify, "function");
  assert.equal(typeof cjs.detectScript, "function");
  assert.equal(cjs.slugify("Шумадија"), "sumadija");
});
