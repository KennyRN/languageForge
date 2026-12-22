// Regression tests for behaviour that works today. These must stay green.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  seedCulture, generateBatch, deriveCulture, mergeCultures, resolvePlaceSourceCulture,
  generateTraditionBatch, NAMING_TRADITIONS, renderLanguagePage, extractDescriptionFromPage, syllabify,
} from "../src/core";
import { MOODS, pinClock, proto } from "./helpers";

pinClock();

test("seeding is deterministic and mints are stable", () => {
  for (const mood of MOODS) {
    const a = proto(mood), b = proto(mood);
    assert.deepEqual(a.elements, b.elements);
    assert.deepEqual(a.roots.map(r => [r.form, r.meaning]), b.roots.map(r => [r.form, r.meaning]));
  }
});

test("every mood and familiarity fills a mixed batch of 30 unique names", () => {
  for (const mood of MOODS) for (const fam of ["familiar", "alien"] as const) {
    const c = proto(mood, `fill-${mood}-${fam}`, fam);
    const names = generateBatch(c, "personal", 30).map(g => g.name.toLowerCase());
    assert.equal(names.length, 30, `${mood}/${fam} filled ${names.length}/30`);
    assert.equal(new Set(names).size, 30);
  }
});

test("meaning mode fills, and two-root compounds survive the gate", () => {
  for (const mood of MOODS) {
    const c = proto(mood, `compound-${mood}`);
    const names = generateBatch(c, "personal", 100, "meaning");
    assert.equal(names.length, 100, `${mood} filled ${names.length}/100`);
    const two = names.filter(n => (n.roots?.length ?? 0) >= 2);
    assert.ok(two.length >= 30, `${mood}: only ${two.length}/100 two-root names`);
    for (const n of two) assert.equal(n.gloss, n.roots!.map(r => r.meaning).join(" + "));
  }
});

test("a name never uses the same root twice", () => {
  const c = seedCulture({ name: "P", mood: "grand", register: "ancient", familiarity: "familiar", environment: "forest", packs: [], seed: "dupes" });
  for (const n of generateBatch(c, "personal", 200, "meaning")) {
    const meanings = (n.roots ?? []).map(r => r.meaning);
    assert.equal(new Set(meanings).size, meanings.length, `${n.name}: ${n.gloss}`);
  }
});

test("compound names stay within one syllable of the old ceiling on average", () => {
  for (const mood of MOODS) {
    const c = proto(mood, `len-${mood}`);
    const syl = generateBatch(c, "personal", 100, "meaning").map(n => syllabify(n.name).length);
    const mean = syl.reduce((a, b) => a + b, 0) / syl.length;
    assert.ok(mean <= c.syllableRange[1] + 0.5, `${mood}: mean ${mean.toFixed(2)} syllables`);
  }
});

test("derive and merge record lineage and carry the naming tradition", () => {
  const a = seedCulture({ name: "A", mood: "harsh", register: "balanced", familiarity: "familiar", environment: "mountain", packs: [], seed: "lin-a", traditionId: "old_norse" });
  const b = proto("soft", "lin-b");
  assert.equal(a.traditionId, "old_norse");
  const child = deriveCulture(a, "Child", "sister", ["germanic_hardening"]);
  assert.deepEqual(child.parentIds, [a.id]);
  assert.equal(child.generation, 1);
  assert.equal(child.traditionId, "old_norse");
  assert.equal(child.roots.length, a.roots.length);
  const merged = mergeCultures([a, b], "Mix", "sister", ["romance_softening"]);
  assert.deepEqual(merged.parentIds, [a.id, b.id]);
  assert.equal(merged.driftMode, "family-contact");
  assert.equal(merged.traditionId, "old_norse");
  assert.throws(() => mergeCultures([a], "Solo", "sister", []));
});

test("an unknown tradition id is ignored rather than stored", () => {
  const c = seedCulture({ name: "X", mood: "soft", register: "balanced", familiarity: "familiar", environment: "forest", packs: [], seed: "bad-trad", traditionId: "klingon" });
  assert.equal(c.traditionId, undefined);
});

test("place strata reach back through the lineage", () => {
  const p0 = proto("grand", "strata");
  const g1 = deriveCulture(p0, "g1", "distant", ["vowel_shift"]);
  const g2 = deriveCulture(g1, "g2", "distant", ["germanic_hardening"]);
  const g3 = deriveCulture(g2, "g3", "distant", ["syllable_erosion"]);
  const all = [p0, g1, g2, g3];
  assert.equal(resolvePlaceSourceCulture(g3, all, "settlement").id, g3.id);
  assert.equal(resolvePlaceSourceCulture(g3, all, "kingdom").id, g2.id);
  assert.equal(resolvePlaceSourceCulture(g3, all, "continent").id, g1.id);
  assert.equal(resolvePlaceSourceCulture(g3, all, "feature").id, p0.id);
});

test("all nine traditions generate people, places and houses", () => {
  const c = proto("soft", "traditions");
  assert.equal(Object.keys(NAMING_TRADITIONS).length, 9);
  for (const [id, t] of Object.entries(NAMING_TRADITIONS)) {
    for (const gender of ["masculine", "feminine", "neutral"] as const) {
      assert.ok(generateTraditionBatch(c, t, "personal", 10, gender).length >= 8, `${id} personal/${gender}`);
    }
    for (const pt of ["settlement", "feature"] as const) {
      assert.ok(generateTraditionBatch(c, t, "place", 10, "neutral", pt).length >= 8, `${id} place/${pt}`);
    }
    assert.ok(generateTraditionBatch(c, t, "house", 10).length >= 8, `${id} house`);
  }
});

test("the language page keeps user prose outside the managed block", () => {
  const c = proto("soft", "page");
  const page = renderLanguagePage(c);
  assert.ok(page.includes("lf:managed:start") && page.includes("lf-id:") && page.includes("## Notes"));
  assert.ok(renderLanguagePage(c, [], page + "\nMy private lore.\n").includes("My private lore."));
});

test("an empty description reads as empty, not as the page's own markup", () => {
  const c = proto("harsh", "desc");
  const page = renderLanguagePage(c, [c]);
  assert.equal(extractDescriptionFromPage(page), "");
  const written = page.replace("## Description\n", "## Description\nSpoken in the hills.\n\n### Notes\nOld.\n");
  assert.equal(extractDescriptionFromPage(written), "Spoken in the hills.\n\n### Notes\nOld.");
  assert.match(renderLanguagePage(c, [c], written), /Spoken in the hills\./);
});
