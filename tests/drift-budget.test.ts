// Drift budget — what language history needs from sound change.
// Every test here is marked `todo` because the engine does not meet it yet (measured in the
// December 2026 audit). They run and report on every `npm test` without failing the build.
// As Phases 1 and 2 land, remove `todo` from each one that turns green: it then becomes a
// regression test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { deriveCulture, DRIFT_PACKS, MOOD_DEFAULT_DRIFT_PACK, Culture } from "../src/core";
import { MOODS, pinClock, proto, changedShare, read } from "./helpers";

pinClock();
const DESCENT = Object.keys(DRIFT_PACKS).filter(id => DRIFT_PACKS[id].appliesTo === "descent");

test("Phase 1: an unconditional rule applies to every eligible word", { todo: true }, () => {
  const p = proto("harsh", "regular");
  const d = deriveCulture(p, "D", "distant", ["germanic_hardening"]);
  // germanic_hardening turns every k into h and every g into k, so no original k may survive
  // as a plain k in the same position; simplest observable: a root with no g cannot contain k.
  const leaks = p.roots.filter((r, i) => !/g/i.test(r.form) && /k/i.test(r.form) && /k/i.test(d.roots[i].form));
  assert.equal(leaks.length, 0, `${leaks.length} roots kept a k that the rule should have changed`);
});

test("Phase 1: the same recipe gives the same daughter", { todo: true }, () => {
  const p = proto("harsh", "repeat");
  const a = deriveCulture(p, "A", "sister", ["romance_softening"]);
  const b = deriveCulture(p, "A", "sister", ["romance_softening"]);
  assert.deepEqual(a.roots.map(r => r.form), b.roots.map(r => r.form));
});

test("Phase 1: vocabulary and name elements undergo the same changes", { todo: true }, () => {
  const p = proto("harsh", "consistent");
  const d = deriveCulture(p, "D", "distant", ["germanic_hardening"]);
  const elements = [...d.elements.start, ...d.elements.middle, ...d.elements.end];
  // After a full k>h, g>k shift, k can only come from an old g. Elements and roots must agree.
  const pElements = [...p.elements.start, ...p.elements.middle, ...p.elements.end];
  const stale = elements.filter((el, i) => /k/i.test(el) && !/g/i.test(pElements[i]));
  assert.equal(stale.length, 0, `${stale.length} elements kept an unshifted k`);
});

test("Phase 1: no regex lookbehind in the core (older WebKit: Obsidian on iOS < 16.4, Tauri on macOS < 13.3)", { todo: true }, () => {
  assert.ok(!/\(\?<[=!]/.test(read("src/engine.ts")));
});

test("Phase 2: each mood's default pack changes at least 10% of its vocabulary", { todo: true }, () => {
  const weak: string[] = [];
  for (const mood of MOODS) {
    const p = proto(mood, `default-${mood}`);
    const share = changedShare(p, deriveCulture(p, "D", "distant", [MOOD_DEFAULT_DRIFT_PACK[mood]]));
    if (share < 0.1) weak.push(`${mood}/${MOOD_DEFAULT_DRIFT_PACK[mood]}=${Math.round(share * 100)}%`);
  }
  assert.deepEqual(weak, []);
});

test("Phase 2: no descent pack is a no-op on any mood", { todo: true }, () => {
  const dead: string[] = [];
  for (const mood of MOODS) for (const pack of DESCENT) {
    const p = proto(mood, `noop-${mood}`);
    if (changedShare(p, deriveCulture(p, "D", "distant", [pack])) === 0) dead.push(`${mood}/${pack}`);
  }
  assert.deepEqual(dead, []);
});

test("Phase 2: a five-step chain is still changing at step five", { todo: true }, () => {
  const spent: string[] = [];
  for (const pack of DESCENT) {
    let cur: Culture = proto("harsh", "chain");
    let prev = cur;
    for (let g = 1; g <= 5; g++) { prev = cur; cur = deriveCulture(cur, `g${g}`, "distant", [pack]); }
    if (changedShare(prev, cur) < 0.05) spent.push(pack);
  }
  assert.deepEqual(spent, []);
});

test("Phase 2: four erosion steps make words shorter", { todo: true }, () => {
  const meanLen = (c: Culture) => c.roots.reduce((t, r) => t + r.form.length, 0) / c.roots.length;
  const longer: string[] = [];
  for (const pack of DESCENT.filter(id => DRIFT_PACKS[id].direction === "erosion")) {
    const p = proto("harsh", "wear");
    let cur = p;
    for (let g = 1; g <= 4; g++) cur = deriveCulture(cur, `g${g}`, "distant", [pack]);
    if (meanLen(cur) > meanLen(p) - 0.5) longer.push(`${pack}: ${meanLen(p).toFixed(1)} -> ${meanLen(cur).toFixed(1)}`);
  }
  assert.deepEqual(longer, []);
});

test("Phase 2: drift leaves no doubled-digraph artefacts", { todo: true }, () => {
  let cur: Culture = proto("harsh", "artefact");
  const bad: string[] = [];
  for (let g = 1; g <= 4; g++) {
    cur = deriveCulture(cur, `g${g}`, "sister", ["germanic_hardening"]);
    for (const r of cur.roots) if (/thh|hh|dhh|ghh/i.test(r.form)) bad.push(r.form);
  }
  assert.deepEqual(bad, []);
});
