// Working backwards: giving a language that already exists an ancestor.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  Culture, DRIFT_PACKS, addAncestor, checkAncestor, defaultWorld, deriveInTime, evolveWord, generateBatch, reconstruct,
  removeLanguage, renderGlossaryPage, renderLanguagePage, suggestAncestorName, suggestAncestorPack, traceWord, withDescendants,
} from "../src/core";
import { MOODS, changedShare, pinClock, proto } from "./helpers";

pinClock();
const PACKS = Object.keys(DRIFT_PACKS).filter(id => DRIFT_PACKS[id].appliesTo === "descent");
const give = (c: Culture, all = [c], over = {}) =>
  addAncestor(all, c, { name: "Proto", relation: "branch", drift: 2, packId: suggestAncestorPack(c, 2), ...over });
const find = (cs: Culture[], c: Culture) => cs.find(x => x.id === c.id)!;

for (const familiarity of ["familiar", "alien"] as const) {
  test(`every ancestor's words lead back to today's, or are flagged (${familiarity})`, () => {
    for (const mood of MOODS) for (const packId of PACKS) for (const drift of [0.65, 2]) {
      const c = proto(mood, `anc-${mood}`, familiarity);
      const before = structuredClone(c);
      const { ancestor, cultures } = give(c, [c], { packId, drift });
      const now = find(cultures, c);
      assert.deepEqual(c, before, "the original object must not be touched");
      assert.deepEqual(now.roots.map(r => r.form), before.roots.map(r => r.form));
      assert.deepEqual([now.elements, now.classes, now.id, now.name], [before.elements, before.classes, before.id, before.name]);
      now.roots.forEach((r, i) => {
        const expected = evolveWord(ancestor.roots[i].form, now.soundChanges!, now.stress);
        assert.equal(r.irregular?.expected ?? r.form, expected, `${mood} ${packId}: ${ancestor.roots[i].form}`);
        assert.equal(!!r.irregular, expected !== r.form);
      });
      assert.ok(now.roots.filter(r => r.irregular).length <= now.roots.length * 0.06);
      assert.ok(ancestor.roots.every(r => /^[a-z]+$/i.test(r.form)));
    }
  });
}

test("the suggested pack always finds a past that is different but recognisable", () => {
  for (const familiarity of ["familiar", "alien"] as const) for (const mood of MOODS) for (const drift of [0.65, 1, 2, 4]) {
    const c = proto(mood, `sug-${mood}`, familiarity);
    const { ancestor } = give(c, [c], { drift, packId: suggestAncestorPack(c, drift) });
    const share = changedShare(c, ancestor);
    assert.ok(share >= 0.2 && share <= 0.95, `${familiarity} ${mood} ${drift}: ${share}`);
    assert.ok(generateBatch(ancestor, "personal", 20).length >= 18, "the ancestor cannot name anyone");
  }
});

test("a pack the words rule out is reported, not forced", () => {
  assert.equal(reconstruct(proto("harsh", "anc-harsh"), "germanic_hardening", 1).share, 0);
});

test("an ancestor's sister branch is recognisably related to the first language", () => {
  const c = proto("grand", "sister");
  const { ancestor, cultures } = give(c);
  const sister = deriveInTime(ancestor, { name: "Sister", relation: "branch", drift: "distant", packIds: ["vowel_shift"] });
  const all = [...cultures, sister];
  assert.ok(changedShare(c, sister) > 0.3);
  const word = find(cultures, c).roots.findIndex((r, i) => r.form !== ancestor.roots[i].form);
  const trace = (l: Culture) => traceWord(l.roots[word], l, all).map(s => s.cultureName);
  assert.equal(trace(find(cultures, c))[0], "Proto");
  assert.equal(trace(sister)[0], "Proto");
});

test("the family below moves down a generation, and dates join up", () => {
  const c = proto("soft", "gens"); c.period = { from: 200 };
  const kid = deriveInTime(c, { name: "Kid", relation: "branch", from: 600, packIds: ["vowel_shift"] });
  const grandkid = deriveInTime(kid, { name: "Grandkid", relation: "stage", from: 900, packIds: ["vowel_shift"] });
  const words = JSON.stringify([kid.roots, grandkid.roots]);
  const { ancestor, cultures } = give(c, [c, kid, grandkid], { from: -800 });
  assert.deepEqual(cultures.map(x => [x.name, x.generation]), [["Proto", 1], ["Kid", 2], ["Grandkid", 3], ["Proto", 0]]);
  assert.deepEqual([ancestor.period, ancestor.status], [{ from: -800, to: 200 }, "dead"]);
  assert.equal(find(cultures, c).driftWaves, 2);
  assert.equal(JSON.stringify([kid.roots, grandkid.roots]), words);
  assert.match(checkAncestor(c, 300)!, /has to begin before/);
  assert.match(checkAncestor(find(cultures, c), -900)!, /already has an ancestor/);
});

test("borrowed words are left out of the ancestor", () => {
  const c = proto("harsh", "loans");
  c.roots[3] = { ...c.roots[3], loanOrigin: { donorCultureId: "x", edgeId: "y" } };
  const { ancestor, cultures } = give(c);
  assert.equal(ancestor.roots.length, c.roots.length - 1);
  const now = find(cultures, c);
  assert.equal(now.roots[3].etyma, undefined);
  now.roots.forEach(r => { if (r.etyma) assert.ok(ancestor.roots.some(a => a.meaning === r.meaning && a.form === r.etyma![0].form)); });
});

test("deleting a reconstructed ancestor gives the language back as it was", () => {
  const c = proto("bright", "undo");
  const kid = deriveInTime(c, { name: "Kid", relation: "branch", drift: "sister", packIds: ["vowel_shift"] });
  const before = structuredClone([c, kid]);
  const { ancestor, cultures } = give(c, [c, kid]);
  const sister = deriveInTime(ancestor, { name: "Sister", relation: "branch", drift: "sister", packIds: ["vowel_shift"] });
  const all = [...cultures, sister];
  assert.deepEqual(withDescendants(all, ancestor.id).map(x => x.name), ["Proto", "Sister"]);
  assert.deepEqual(removeLanguage(all, ancestor.id), before);
});

test("an ancestor can have an ancestor, and pages tell the story", () => {
  const c = proto("harsh", "chain");
  const one = give(c, [c], { name: "Proto-One" });
  const two = give(one.ancestor, one.cultures, { name: "Proto-Two" });
  assert.deepEqual(two.cultures.map(x => x.generation), [2, 1, 0]);
  const now = find(two.cultures, c);
  const i = now.roots.findIndex((r, k) => r.form !== one.ancestor.roots[k].form);
  assert.equal(traceWord(now.roots[i], now, two.cultures).length, 3);
  assert.match(renderLanguagePage(now, two.cultures), /reconstructed from Proto's own words/);
  assert.match(renderGlossaryPage(now, two.cultures), new RegExp(`\\*${two.ancestor.roots[i].form.toLowerCase()} >`, "i"));
});

test("ancestor names follow the relation", () => {
  const w = defaultWorld(), c = { ...proto("soft"), name: "Velari" };
  assert.equal(suggestAncestorName(c, "branch", w, ["Velari"]), "Proto-Velari");
  assert.equal(suggestAncestorName(c, "stage", w, ["Velari"], -400), "Old Velari");
  assert.equal(suggestAncestorName({ ...c, name: "Old Velari" }, "stage", w, ["Old Velari"], -1000), "Ancient Velari");
  assert.equal(suggestAncestorName({ ...c, name: "Proto-Velari" }, "branch", w, ["Proto-Velari"]), "Pre-Velari");
});
