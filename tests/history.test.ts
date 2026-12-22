// Phase 3: years, stages, and the history builder.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  Culture, HistoryPlan, World, ageAt, ageCulture, buildHistory, checkDates, checkPlan, checkStage, checkWorld, closeForStage,
  defaultWorld, deriveCulture, deriveInTime, formatAges, parseAges, parseYear, periodText, proposeHistory, removeFromPlan,
  removeLanguage, renderLanguagePage, suggestStageName, wavesForSpan, withDescendants, YEARS_PER_WAVE,
} from "../src/core";
import { layoutTimeline } from "../src/familyTreeView";
import { MOODS, changedShare, pinClock, proto } from "./helpers";

pinClock();
const world = defaultWorld();
const dated = (c: Culture, from: number): Culture => { c.period = { from }; return c; };
const request = (over = {}) => ({ start: -2000, living: 4, extinct: 2, rate: "normal" as const, seed: "s", ...over });
const PACKS = ["germanic_hardening"];

test("years are named by the world's ages", () => {
  assert.equal(ageAt(world, -5000), "");
  assert.equal(ageAt(world, -500), "Old");
  assert.equal(ageAt(world, 999), "Modern");
  assert.deepEqual(parseAges(formatAges(world.ages)), world.ages);
  assert.equal(parseAges("Old -500"), null);
  assert.equal(parseYear(" -1200 "), -1200);
  assert.equal(parseYear("12a"), null);
  assert.equal(parseYear(""), null);
});

test("more years, or a faster pace, means more change", () => {
  assert.equal(wavesForSpan(YEARS_PER_WAVE), 1);
  assert.ok(wavesForSpan(1000, "conservative") < wavesForSpan(1000) && wavesForSpan(1000) < wavesForSpan(1000, "fast"));
  const p = dated(proto("harsh", "years"), 0);
  const share = (from: number) => changedShare(p, deriveInTime(p, { name: `Y${from}`, relation: "branch", from, packIds: PACKS }));
  assert.ok(share(100) < share(400) && share(400) <= share(1000), `${share(100)} ${share(400)} ${share(1000)}`);
  const early = deriveInTime(p, { name: "A", relation: "branch", from: 100, packIds: PACKS }).soundChanges!;
  const late = deriveInTime(p, { name: "B", relation: "branch", from: 1000, packIds: PACKS }).soundChanges!;
  assert.deepEqual(late.slice(0, early.length), early, "a longer span must carry on from a shorter one");
});

test("one wave by years equals the 'distant' level, and undated languages still use levels", () => {
  const p = proto("soft", "undated");
  assert.deepEqual(deriveCulture(p, "A", 1, PACKS).soundChanges, deriveCulture(p, "B", "distant", PACKS).soundChanges);
  const c = deriveInTime(p, { name: "C", relation: "branch", drift: "dialect", packIds: PACKS });
  assert.equal(c.driftLevel, "dialect");
  assert.equal(c.period, undefined);
});

test("a later stage ends the earlier one; a branch does not", () => {
  const p = dated(proto("harsh", "stage"), 0);
  const branch = deriveInTime(p, { name: "Branch", relation: "branch", from: 300, packIds: PACKS });
  closeForStage(p, branch);
  assert.deepEqual([p.period, p.status], [{ from: 0 }, undefined]);
  assert.match(checkStage(p, 200, [branch])!, /Branch branched off/);
  const stage = deriveInTime(p, { name: "Stage", relation: "stage", from: 600, packIds: PACKS });
  closeForStage(p, stage);
  assert.deepEqual([p.period, p.status], [{ from: 0, to: 600 }, "dead"]);
  assert.match(checkStage(p, 700, [branch, stage])!, /already become Stage/);
  assert.match(checkDates({ from: 700 }, world, [p])!, /no longer spoken after 600/);
  const page = renderLanguagePage(p, [p, branch, stage], undefined, world);
  assert.match(page, /Became: \[\[Stage/);
  assert.match(page, /Descendants: \[\[Branch/);
  assert.match(page, /Spoken: 0 to 600 \(Old to Middle age\), no longer spoken\./);
  assert.match(renderLanguagePage(stage, [p, branch, stage], undefined, world), /Grew out of: \[\[Proto/);
});

test("keeping an aged language gives the words the preview showed", () => {
  const p = dated(proto("grand", "keep"), 0);
  const waves = wavesForSpan(700);
  const kept = deriveInTime(p, { name: "Kept", relation: "stage", from: 700, packIds: PACKS });
  const preview = ageCulture(p, PACKS[0], waves, "personal", "phonetic");
  assert.equal(preview.modern.samples.length > 0, true);
  assert.deepEqual(deriveCulture(p, "Other", waves, PACKS).roots.map(r => r.form), kept.roots.map(r => r.form));
});

test("impossible dates are refused", () => {
  const p = dated(proto("soft", "dates"), 100);
  const kid = deriveInTime(p, { name: "Kid", relation: "branch", from: 400, packIds: PACKS });
  assert.match(checkDates({ from: 50 }, world, [p])!, /after Proto does/);
  assert.match(checkDates({ from: 2000 }, world)!, /current year/);
  assert.match(checkDates({ from: 100, to: 90, status: "dead" }, world)!, /end after it begins/);
  assert.match(checkDates({ from: 100, to: 500 }, world)!, /living language has no end/);
  assert.match(checkDates({ from: 450 }, world, [], [kid])!, /Kid came from it/);
  assert.equal(checkDates({ from: 100, to: 500, status: "dead" }, world, [], [kid]), null);
  assert.match(checkWorld({ ...world, now: 300 }, [p, kid])!, /Kid/);
  assert.equal(checkWorld(world, [p, kid]), null);
});

test("stage names follow the ages", () => {
  const p = { ...proto("soft", "names"), name: "Old Velari" };
  assert.equal(suggestStageName(p, world, ["Old Velari"], 300), "Middle Velari");
  assert.equal(suggestStageName(p, world, ["Old Velari"], -400), "Late Velari");
  assert.equal(suggestStageName({ ...p, name: "Proto-Velari" }, world, [], undefined), "Late Velari");
  assert.ok(!["middle velari", "late velari"].includes(suggestStageName(p, world, ["Middle Velari", "Late Velari"], 300).toLowerCase()));
});

// The proposals are the heart of this phase, so sweep them: moods x depth x family size.
const SWEEP: [number, number, number][] = [[-2000, 4, 2], [-2000, 1, 0], [-200, 8, 4], [600, 3, 1], [900, 2, 1], [890, 8, 4]];
for (const mood of MOODS) {
  test(`every proposed history is ready to build (${mood})`, () => {
    for (const [start, living, extinct] of SWEEP) {
      const p = proto(mood, `sweep${start}`);
      const plan = proposeHistory(p, request({ start, living, extinct }), world);
      assert.deepEqual(checkPlan(p, plan, world), [], `${mood} ${start}`);
      assert.equal(plan.nodes.filter(n => n.status === "living").length, living);
      const { proto: root, cultures } = buildHistory(p, plan);
      assert.equal(p.period, undefined, "building must not touch the proto-language");
      const all = [root, ...cultures];
      assert.equal(new Set(all.map(c => c.id)).size, all.length);
      for (const c of cultures) {
        const parent = all.find(x => x.id === c.parentIds![0])!;
        assert.equal(checkDates({ ...c.period!, status: c.status }, world, [parent], all.filter(x => x.parentIds?.[0] === c.id)), null, c.name);
      }
    }
  });
}

test("a proposed family really diverges, and repeats for the same seed", () => {
  const p = proto("harsh", "diverge");
  const plan = proposeHistory(p, request(), world);
  assert.deepEqual(proposeHistory(p, request(), world), plan);
  assert.notDeepEqual(proposeHistory(p, request({ seed: "t" }), world), plan);
  const living = buildHistory(p, plan).cultures.filter(c => c.status === "living");
  for (const [i, a] of living.entries()) {
    assert.ok(changedShare(p, a) > 0.4, `${a.name} hardly changed`);
    for (const b of living.slice(i + 1)) assert.ok(changedShare(a, b) > 0.2, `${a.name} and ${b.name} are nearly the same`);
  }
});

test("editing one language leaves its cousins' words alone", () => {
  const p = proto("bright", "edit");
  const plan: HistoryPlan = proposeHistory(p, request(), world);
  const before = buildHistory(p, plan).cultures;
  const edited = structuredClone(plan);
  const leaf = edited.nodes.findIndex(n => n.status === "living");
  Object.assign(edited.nodes[leaf], { name: "Renamed", packIds: ["syllable_erosion"], rate: "fast" });
  const after = buildHistory(p, edited).cultures;
  assert.equal(after[leaf].name, "Renamed");
  assert.notDeepEqual(after[leaf].roots, before[leaf].roots);
  before.forEach((c, i) => { if (i !== leaf) assert.deepEqual(after[i], c); });
});

test("a broken plan says what is wrong, and removing a branch takes its descendants", () => {
  const p = proto("soft", "broken");
  const plan = proposeHistory(p, request(), world);
  const problemsWith = (change: (x: HistoryPlan) => void): string => {
    const x = structuredClone(plan); change(x);
    return checkPlan(p, x, world).map(q => q.problem).join("\n");
  };
  assert.match(problemsWith(x => { x.nodes[0].name = " "; }), /needs a name/);
  assert.match(problemsWith(x => { x.nodes[1].name = x.nodes[0].name; }), /already has this name/);
  assert.match(problemsWith(x => { x.nodes[0].from = -2500; }), /has to begin after/);
  assert.match(problemsWith(x => { x.nodes = []; }), /no languages/);
  const top = plan.nodes.find(n => plan.nodes.some(k => k.parentKey === n.key))!;
  const pruned = removeFromPlan(plan, top.key);
  assert.ok(pruned.nodes.length < plan.nodes.length - 1);
  assert.ok(pruned.nodes.every(n => n.parentKey === null || pruned.nodes.some(k => k.key === n.parentKey)));
});

test("deleting a language takes its descendants and reopens what it grew out of", () => {
  const p = dated(proto("soft", "delete"), 0);
  const stage = deriveInTime(p, { name: "S", relation: "stage", from: 400, packIds: PACKS });
  closeForStage(p, stage);
  const kid = deriveInTime(stage, { name: "K", relation: "branch", from: 700, packIds: PACKS });
  const other = proto("harsh", "other");
  assert.deepEqual(withDescendants([p, stage, kid, other], stage.id).map(c => c.name), ["S", "K"]);
  assert.deepEqual(removeLanguage([p, stage, kid, other], stage.id), [p, other]);
  assert.deepEqual([p.period, p.status], [{ from: 0 }, undefined]);
});

test("the timeline puts languages in year order without overlaps", () => {
  const check = (cultures: Culture[], w: World) => {
    const layout = layoutTimeline(cultures, w);
    const at = new Map(layout.nodes.map(n => [n.id, n]));
    assert.equal(at.size, cultures.length);
    for (const n of layout.nodes) assert.ok(Number.isFinite(n.cx) && Number.isFinite(n.cy), n.name);
    for (const [i, a] of layout.nodes.entries()) for (const b of layout.nodes.slice(i + 1)) {
      assert.ok(Math.abs(a.cx - b.cx) >= 112 || Math.abs(a.cy - b.cy) >= 36, `${a.name} overlaps ${b.name}`);
    }
    for (const a of cultures) for (const b of cultures) {
      if (a.period && b.period && a.period.from < b.period.from) assert.ok(at.get(a.id)!.cy < at.get(b.id)!.cy);
    }
    for (const c of cultures) for (const id of c.parentIds ?? []) assert.ok(at.get(id)!.cy < at.get(c.id)!.cy, `${c.name} is above its parent`);
    return layout;
  };
  for (const [start, living, extinct] of SWEEP) {
    const p = proto("harsh", `line${start}`);
    const built = buildHistory(p, proposeHistory(p, request({ start, living, extinct }), world));
    const undatedKid = deriveCulture(built.cultures[0], "Undated", "sister", PACKS);
    const alone = proto("soft", "alone");
    const layout = check([built.proto, ...built.cultures, undatedKid, alone], world);
    assert.ok(layout.nodes.find(n => n.id === alone.id)!.cx > layout.undatedX!);
  }
  assert.match(periodText({ ...proto("soft"), period: { from: 5 } }), /^from 5$/);
});
