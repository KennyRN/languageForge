// Phase 2: the rule language, waves that carry on down a line, and data-driven defaults.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  deriveCulture, mergeCultures, ageCulture, evolveWord, forecastDrift, suggestDriftPack, seedCulture,
  generateBatch, DRIFT_PACKS, Culture, SoundChange,
} from "../src/core";
import { MOODS, pinClock, proto, changedShare, ROOT } from "./helpers";

pinClock();
const DESCENT = Object.keys(DRIFT_PACKS).filter(id => DRIFT_PACKS[id].appliesTo === "descent");
const law = (from: string, to: string, when: SoundChange["when"], ctx: Partial<SoundChange> = {}): SoundChange => ({ from, to, when, gloss: "", ...ctx });

test("sound classes map in step, and digraphs count as one sound", () => {
  assert.equal(evolveWord("kapotak", [law("T", "D", "intervocalic")]), "kabodak");
  assert.equal(evolveWord("atha", [law("T", "D", "intervocalic")]), "atha");
  assert.equal(evolveWord("shasa", [law("s", "z", "always")]), "shaza");
  assert.equal(evolveWord("arna", [law("RN", "22", "always")]), "anna");
  assert.equal(evolveWord("karla", [law("RR", "21", "always")]), "kalra");
});

test("neighbouring sounds can condition a change", () => {
  assert.equal(evolveWord("kantiba", [law("a", "e", "always", { before: "C+i" })]), "kentiba");
  assert.equal(evolveWord("karata", [law("t", "", "final", { after: "V" })]), "karata");
  const syncope = law("V", "", "unstressed", { after: "VC", before: "CV" });
  assert.equal(evolveWord("kadamana", [syncope]), "kadmana", "two neighbouring vowels must not both drop");
});

test("weak vowels depend on the language's stress", () => {
  const blur = law("a", "e", "unstressed");
  assert.equal(evolveWord("karanata", [blur], "initial"), "karenete");
  assert.equal(evolveWord("karanata", [blur], "penult"), "kerenate");
});

test("a line carries on through the waves instead of replaying the first", () => {
  const p = proto("harsh", "waves");
  const rules = DRIFT_PACKS.celtic_lenition.waves.map(w => w.rules);
  let c: Culture = p;
  let seen = 0;
  for (let g = 0; g < 2; g++) {
    c = deriveCulture(c, `g${g}`, "distant", ["celtic_lenition"]);
    assert.deepEqual(c.soundChanges, rules.flat().slice(seen, seen + c.soundChanges!.length));
    seen += c.soundChanges!.length;
    assert.equal(c.driftProgress!.celtic_lenition, seen);
  }
  assert.equal(p.driftProgress, undefined);
});

test("two packs can be stacked, and each keeps its own place", () => {
  const p = proto("harsh", "stack");
  const d = deriveCulture(p, "D", "distant", ["vowel_shift", "germanic_hardening"]);
  assert.deepEqual(Object.keys(d.driftProgress!), ["vowel_shift", "germanic_hardening"]);
  const next = deriveCulture(d, "E", "distant", ["vowel_shift"]);
  assert.equal(next.driftProgress!.germanic_hardening, d.driftProgress!.germanic_hardening);
  const m = mergeCultures([d, proto("soft", "stack2")], "M", "sister", ["vowel_shift"]);
  assert.ok(m.driftProgress!.vowel_shift > d.driftProgress!.vowel_shift);
});

test("the forecast matches what deriving then does", () => {
  for (const mood of MOODS) for (const pack of DESCENT) for (const level of ["dialect", "sister", "distant"] as const) {
    const p = proto(mood, `fc-${mood}`);
    const actual = deriveCulture(p, "D", level, [pack]);
    const held = actual.roots.filter(r => r.irregular).length / p.roots.length;
    assert.ok(Math.abs(forecastDrift(p, pack, level).share - changedShare(p, actual) - held) < 1e-9);
  }
});

test("the suggested pack always does something noticeable but not total", () => {
  for (const mood of MOODS) {
    const p = proto(mood, `sug-${mood}`);
    const share = forecastDrift(p, suggestDriftPack(p), "sister").share;
    assert.ok(share > 0.2 && share < 0.8, `${mood}: ${share.toFixed(2)}`);
  }
});

test("wearing a language down moves it from ancient towards modern", () => {
  const p = seedCulture({ name: "P", mood: "grand", register: "ancient", familiarity: "familiar", environment: "forest", packs: [], seed: "wear" });
  let c: Culture = p;
  for (let g = 0; g < 4; g++) c = deriveCulture(c, `g${g}`, "distant", ["syllable_erosion"]);
  assert.ok(c.wear! > 0.5);
  assert.notEqual(c.register, "ancient");
  assert.ok(c.syllableRange[1] < p.syllableRange[1]);
  const shifted = deriveCulture(p, "S", "distant", ["vowel_shift"]);
  assert.equal(shifted.register, "ancient");
  assert.deepEqual(shifted.syllableRange, p.syllableRange);
});

test("aging in place continues from where the line has got to", () => {
  const d = deriveCulture(proto("harsh", "agew"), "D", "distant", ["romance_softening"]);
  const aged = ageCulture(d, "romance_softening", "distant").modern.roots.map(r => r.form);
  assert.deepEqual(aged, deriveCulture(d, "E", "distant", ["romance_softening"]).roots.map(r => r.form));
});

test("six generations keep every word readable and still fill batches", () => {
  const bad: string[] = [];
  for (const mood of MOODS) for (const pack of DESCENT) {
    let c: Culture = proto(mood, `six-${mood}`);
    for (let g = 0; g < 6; g++) c = deriveCulture(c, `g${g}`, "distant", [pack]);
    for (const r of c.roots) {
      if (!/^[a-z]{3,}$/i.test(r.form) || !/[aeiouy]/i.test(r.form) || /([^aeiouy])\1\1/i.test(r.form)) bad.push(`${mood}/${pack}: ${r.form}`);
    }
    const n = generateBatch(c, "personal", 20).length;
    if (n < 20) bad.push(`${mood}/${pack} filled ${n}`);
  }
  assert.deepEqual(bad, []);
});

test("the Python validator applies the rules exactly as the engine does", () => {
  const words = [...new Set(MOODS.flatMap(m => {
    const p = proto(m, `py-${m}`);
    return [...p.roots.map(r => r.form), ...p.elements.end];
  }))];
  const script = `
import json, sys
sys.path.insert(0, "tools")
sys.dont_write_bytecode = True
from drift_validator import apply_rules
packs = json.load(open("data/drift-packs.json"))["drift_packs"]
words = json.load(sys.stdin)
print(json.dumps({k: [apply_rules([r for w in p["waves"] for r in w["rules"]], x) for x in words] for k, p in packs.items()}))`;
  const py = JSON.parse(execFileSync("python3", ["-c", script], { cwd: ROOT, input: JSON.stringify(words), encoding: "utf8" }));
  for (const [id, pack] of Object.entries(DRIFT_PACKS)) {
    const rules = pack.waves.flatMap(w => w.rules);
    assert.deepEqual(words.map(w => evolveWord(w, rules)), py[id], id);
  }
});
