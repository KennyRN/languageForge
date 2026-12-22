// Phase 1: sound change is regular, frozen on the daughter, and traceable.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  deriveCulture, mergeCultures, ageCulture, evolveWord, traceWord, addClass, renderGlossaryPage,
  renderLanguagePage, generateBatch, DRIFT_PACKS, IRREGULAR_RATE, Culture, SoundChange,
} from "../src/core";
import { MOODS, pinClock, proto } from "./helpers";

pinClock();
const DESCENT = Object.keys(DRIFT_PACKS).filter(id => DRIFT_PACKS[id].appliesTo === "descent");
const law = (from: string, to: string, when: SoundChange["when"]): SoundChange => ({ from, to, when, gloss: "" });

test("each environment matches only where it should", () => {
  assert.equal(evolveWord("tatta", [law("t", "d", "intervocalic")]), "tatta");
  assert.equal(evolveWord("katata", [law("t", "d", "intervocalic")]), "kadada");
  assert.equal(evolveWord("tat", [law("t", "d", "initial")]), "dat");
  assert.equal(evolveWord("tat", [law("t", "d", "final")]), "tad");
  assert.equal(evolveWord("tarta", [law("t", "d", "after_consonant")]), "tarda");
  assert.equal(evolveWord("tarta", [law("t", "d", "before_vowel")]), "darda");
  assert.equal(evolveWord("atra", [law("t", "d", "before_consonant")]), "adra");
  assert.equal(evolveWord("atar", [law("t", "d", "after_vowel")]), "adar");
  assert.equal(evolveWord("karaka", [law("a", "e", "unstressed")]), "kareke");
});

test("rules feed in order, and capitals and ending dashes survive", () => {
  assert.equal(evolveWord("Tapa", [law("p", "b", "intervocalic"), law("b", "v", "intervocalic")]), "Tava");
  assert.equal(evolveWord("-tap", [law("t", "d", "initial"), law("p", "b", "final")]), "-tab");
});

test("the repair pass tidies output and never takes a word's last vowel", () => {
  assert.equal(evolveWord("atha", [law("t", "th", "always")]), "atha");
  assert.equal(evolveWord("katra", [law("a", "", "final")]), "kater");
  assert.equal(evolveWord("ra", [law("a", "", "final")]), "ra");
  assert.equal(evolveWord("orn", [law("n", "", "final"), law("r", "", "final")]), "orn");
});

test("every daughter word is the regular outcome of its parent, or flagged", () => {
  let affected = 0, flagged = 0;
  for (const mood of MOODS) for (const pack of DESCENT) for (const level of ["dialect", "sister", "distant"] as const) {
    const p = proto(mood, `reg-${mood}`);
    const d = deriveCulture(p, "D", level, [pack]);
    p.roots.forEach((r, i) => {
      const regular = evolveWord(r.form, d.soundChanges!, p.stress), got = d.roots[i];
      if (regular === r.form) { assert.equal(got.form, r.form); assert.equal(got.irregular, undefined); return; }
      affected++;
      if (got.irregular) { flagged++; assert.equal(got.form, r.form); assert.equal(got.irregular.expected, regular); }
      else assert.equal(got.form, regular, `${mood}/${pack}: ${r.form}`);
    });
  }
  const rate = flagged / affected;
  assert.ok(rate > IRREGULAR_RATE / 3 && rate < IRREGULAR_RATE * 2, `exception rate ${rate.toFixed(3)} of ${affected}`);
});

test("stronger drift extends weaker drift rather than rerolling it", () => {
  for (const mood of MOODS) for (const pack of DESCENT) {
    const p = proto(mood, `ext-${mood}`);
    const [a, b, c] = (["dialect", "sister", "distant"] as const).map(l => deriveCulture(p, "D", l, [pack]).soundChanges!);
    assert.ok(a.length >= 1 && a.length <= b.length && b.length <= c.length);
    assert.deepEqual(c.slice(0, a.length), a);
    assert.deepEqual(c.slice(0, b.length), b);
  }
});

test("frozen changes are copies, so nothing can edit the pack library through a culture", () => {
  const d = deriveCulture(proto("harsh"), "D", "distant", ["vowel_shift"]);
  d.soundChanges![0].to = "zzz";
  assert.notEqual(DRIFT_PACKS.vowel_shift.waves[0].rules[0].to, "zzz");
});

test("a word can be traced to the proto-language through every step", () => {
  const p = proto("harsh", "trace");
  const a = deriveCulture(p, "Old", "distant", ["vowel_shift"]);
  const b = deriveCulture(a, "New", "distant", ["germanic_hardening"]);
  const all = [p, a, b];
  b.roots.forEach((r, i) => {
    const steps = traceWord(r, b, all);
    assert.deepEqual(steps.map(s => s.form), [p.roots[i].form, a.roots[i].form, r.form]);
    assert.deepEqual(steps.map(s => s.cultureId), all.map(c => c.id));
  });
  assert.equal(traceWord(p.roots[0], p, all).length, 1);
  // With the middle language deleted, the last recorded parent form still shows.
  assert.deepEqual(traceWord(b.roots[0], b, [p, b]).map(s => s.form), [a.roots[0].form, b.roots[0].form]);
});

test("a blended word lists both sources, and merging is repeatable", () => {
  const a = proto("harsh", "ba"), b = proto("soft", "bb");
  const m = mergeCultures([a, b], "M", "distant", ["vowel_shift"]);
  const again = mergeCultures([a, b], "M", "distant", ["vowel_shift"]);
  assert.deepEqual(m.roots, again.roots);
  assert.deepEqual(m.elements, again.elements);
  const steps = traceWord(m.roots[0], m, [a, b, m]);
  assert.equal(steps[steps.length - 1].blendedWith!.length, 1);
});

test("a daughter keeps the parent's custom classes, with evolved endings", () => {
  const p = proto("harsh", "classes");
  addClass(p, "Smiths").endings = ["-gok"];
  const d = deriveCulture(p, "D", "distant", ["germanic_hardening"]);
  const cls = d.classes!.find(c => c.label === "Smiths")!;
  assert.deepEqual(cls.endings, ["-koh"]);
  assert.deepEqual(p.classes!.find(c => c.label === "Smiths")!.endings, ["-gok"]);
});

test("aging in place uses the same changes as deriving", () => {
  const p = proto("grand", "age");
  const aged = ageCulture(p, "celtic_lenition", "sister").modern;
  const d = deriveCulture(p, "D", "sister", ["celtic_lenition"]);
  assert.deepEqual(aged.roots.map(r => r.form), d.roots.map(r => r.form));
  assert.deepEqual(aged.elements, d.elements);
});

test("daughters still fill name batches after four generations", () => {
  const thin: string[] = [];
  for (const mood of MOODS) for (const pack of DESCENT) {
    let c: Culture = proto(mood, `fill-${mood}`);
    for (let g = 0; g < 4; g++) c = deriveCulture(c, `g${g}`, "distant", [pack]);
    const n = generateBatch(c, "personal", 20).length;
    if (n < 20) thin.push(`${mood}/${pack}: ${n}`);
  }
  assert.deepEqual(thin, []);
});

test("pages show the laws and each word's history", () => {
  const p = proto("harsh", "pages");
  const d = deriveCulture(p, "D", "distant", ["vowel_shift"]);
  assert.match(renderLanguagePage(d, [p, d]), /Sound changes, in order: .*o > u everywhere; a > o everywhere/);
  const glossary = renderGlossaryPage(d, [p, d]);
  assert.match(glossary, /\| History \|/);
  assert.match(glossary, /\\\*\w+ > \w+/);
  assert.match(glossary, /irregular; expected/);
  assert.doesNotMatch(renderGlossaryPage(p, [p, d]), /History/);
});
