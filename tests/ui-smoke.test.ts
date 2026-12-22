// Drives the real main.ts against a stub Obsidian API (tests/stubs/obsidian.ts). It cannot
// show that a modal LOOKS right, but it does prove the wiring: the commands exist, the
// buttons call the engine, and the results land in plugin data. Run inside Obsidian before
// a release all the same.
import { test } from "node:test";
import assert from "node:assert/strict";
import LanguageForgePlugin from "../src/main";
import { seedCulture, deriveCulture, NAMING_TRADITIONS, Culture } from "../src/core";
import { App, FakeEl, opened, settingButton, settingNamed, notices } from "./stubs/obsidian";
import { pinClock } from "./helpers";

pinClock();
(globalThis as any).document = { querySelectorAll: () => [] };

type AnyModal = any;
const lastOpened = (): AnyModal => opened[opened.length - 1];
const tick = () => new Promise(r => setTimeout(r, 0));

async function freshPlugin(): Promise<any> {
  const plugin: any = new (LanguageForgePlugin as any)(new App());
  await plugin.onload();
  return plugin;
}
const mk = (name: string, mood: any, traditionId?: string): Culture =>
  seedCulture({ name, mood, register: "balanced", familiarity: "familiar", environment: "forest", packs: [], seed: `ui-${name}`, traditionId });

test("the plugin loads and registers its commands and ribbons", async () => {
  const plugin = await freshPlugin();
  const ids = plugin.commands.map((c: any) => c.id);
  for (const id of ["create-culture", "generate-names", "derive-culture", "age-culture", "create-contact-edge", "view-family-tree"]) {
    assert.ok(ids.includes(id), `missing command ${id}`);
  }
  assert.equal(plugin.ribbons.length, 2);
});

test("blending two parents creates and saves a merged language", async () => {
  const plugin = await freshPlugin();
  const a = mk("Alder", "harsh"), b = mk("Birch", "soft");
  plugin.upsertCulture(a); plugin.upsertCulture(b);

  plugin.commands.find((c: any) => c.id === "derive-culture").callback();
  const modal = lastOpened();
  const mode = settingNamed("Mode")!.controls[0];
  assert.ok(mode.optionList.some(o => o.value === "blend"), "no blend option in the Mode dropdown");

  modal.childMode = "blend";
  modal.render();
  settingButton("Blend the languages")!.clickHandler!();
  assert.ok(notices.includes("Pick at least two parent languages."), "blend ran with no parents picked");

  modal.blendParentIds = new Set([a.id, b.id]);
  modal.childName = "Cedar";
  modal.render();
  settingButton("Blend the languages")!.clickHandler!();

  const card = lastOpened();
  assert.equal(card.culture.name, "Cedar");
  assert.deepEqual(card.culture.parentIds, [a.id, b.id]);
  assert.equal(card.culture.driftMode, "family-contact");

  (card.contentEl as FakeEl).button("Accept culture")!.onclick!();
  await tick();
  assert.equal(plugin.data.cultures.length, 3);
  assert.ok(plugin.saved.length >= 1, "the merged language was not persisted");
});

test("aging still works through the shared controls", async () => {
  const plugin = await freshPlugin();
  const a = mk("Alder", "harsh");
  plugin.upsertCulture(a);
  plugin.commands.find((c: any) => c.id === "derive-culture").callback();
  const modal = lastOpened();
  for (const name of ["New language name", "Drift", "Sound-change pack", "Spelling", "Environment"]) {
    assert.ok(settingNamed(name), `aging tab lost its "${name}" control`);
  }
  modal.childName = "Elder";
  modal.childEnvironment = "coastal";
  settingButton("Derive language")!.clickHandler!();
  const card = lastOpened();
  assert.deepEqual(card.culture.parentIds, [a.id]);
  assert.equal(card.culture.environment, "coastal");
  assert.ok(card.culture.appliedPacks.includes("seafaring"));
});

test("deriving a second daughter by the same recipe warns that the two will match", async () => {
  const plugin = await freshPlugin();
  const a = mk("Alder", "harsh");
  plugin.upsertCulture(a);
  plugin.upsertCulture(deriveCulture(a, "Firsttwin", "sister", ["germanic_hardening"]));
  const derive = (name: string, pack: string) => {
    plugin.commands.find((c: any) => c.id === "derive-culture").callback();
    const modal = lastOpened();
    Object.assign(modal, { branchParentId: a.id, childName: name, childDriftPackId: pack, childDriftPackTouched: true });
    settingButton("Derive language")!.clickHandler!();
  };
  const warned = () => notices.filter(n => n.startsWith("Firsttwin has the same parent")).length;
  derive("Other", "vowel_shift");
  assert.equal(warned(), 0);
  derive("Secondtwin", "germanic_hardening");
  assert.equal(warned(), 1);
});

test("a second pack can be stacked from the Child tab", async () => {
  const plugin = await freshPlugin();
  const a = mk("Alder", "harsh");
  plugin.upsertCulture(a);
  plugin.commands.find((c: any) => c.id === "derive-culture").callback();
  const modal = lastOpened();
  settingNamed("Sound-change pack")!.controls[0].changeHandler!("vowel_shift");
  settingNamed("Drift")!.controls[0].changeHandler!("distant");
  settingNamed("Second sound-change pack")!.controls[0].changeHandler!("germanic_hardening");
  const hints = (modal.contentEl as FakeEl).all().map(e => e.text);
  assert.ok(hints.some(t => /would change about \d+% of Alder's words/.test(t)), "no forecast shown");
  modal.childName = "Stacked";
  settingButton("Derive language")!.clickHandler!();
  assert.deepEqual(lastOpened().culture.driftPackIds, ["vowel_shift", "germanic_hardening"]);
});

test("an open family tree re-renders when a language is saved, and stops after closing", async () => {
  const plugin = await freshPlugin();
  plugin.ribbons[0].callback();           // opens the tree (empty state)
  const tree = lastOpened();
  let renders = 0;
  tree.render = () => { renders++; };
  plugin.upsertCulture(mk("Alder", "harsh"));
  assert.equal(renders, 1);
  tree.close();
  plugin.upsertCulture(mk("Birch", "soft"));
  assert.equal(renders, 1);
});

test("new languages can be given a naming tradition", async () => {
  const plugin = await freshPlugin();
  plugin.commands.find((c: any) => c.id === "create-culture").callback();
  const modal = lastOpened();
  const dd = settingNamed("Naming tradition")!.controls[0];
  assert.equal(dd.optionList.length, Object.keys(NAMING_TRADITIONS).length + 1);
  dd.changeHandler!("welsh");
  modal.traits.name = "Gwern";
  settingButton("Seed the language")!.clickHandler!();
  assert.equal(lastOpened().culture.traditionId, "welsh");
});

test("generation routes through the tradition, and offers every place type", async () => {
  const plugin = await freshPlugin();
  const norse = mk("Norsk", "harsh", "old_norse");
  const plain = mk("Plain", "soft");
  const child = deriveCulture(plain, "Plainchild", "sister", ["celtic_lenition"]);
  for (const c of [norse, plain, child]) plugin.upsertCulture(c);

  const labelsFor = (cultureId: string): string[] => {
    plugin.openGenerate({ cultureId });
    return lastOpened().packsForActiveGen().filter((p: any) => p.cultureId === cultureId).map((p: any) => p.selectorId);
  };
  assert.deepEqual(labelsFor(plain.id).filter(s => s.startsWith("cat:place")), ["cat:place"]);
  const four = ["cat:place", "cat:place:kingdom", "cat:place:continent", "cat:place:feature"];
  assert.deepEqual(labelsFor(child.id).filter(s => s.startsWith("cat:place")), four);
  assert.deepEqual(labelsFor(norse.id).filter(s => s.startsWith("cat:place")), four);

  const run = (cultureId: string, selectorId: string) => {
    plugin.openGenerate({ cultureId, selectorId });
    const m = lastOpened();
    m.render();
    m.batchCount = 25;
    m.runGenerate();
    return m.batch as { name: string; gloss?: string }[];
  };

  const savesBefore = plugin.saved.length;
  const settlements = run(norse.id, "cat:place");
  assert.ok(settlements.length >= 20, `only ${settlements.length} settlements`);
  const generics = NAMING_TRADITIONS.old_norse.toponymicGenerics!.settlement!.map(g => g.form.toLowerCase());
  assert.ok(settlements.every(n => generics.some(g => n.name.toLowerCase().endsWith(g) || n.name.toLowerCase().startsWith(g))),
    "settlement names did not use the tradition's place endings");
  await tick();
  assert.ok(plugin.saved.length > savesBefore, "concepts minted for the tradition were not persisted");

  const men = run(norse.id, "class:masculine");
  assert.ok(men.length >= 20);
  assert.ok(men.some(n => /sson\b/.test(n.name)), "no patronymics among Old Norse masculine names");

  assert.ok(run(norse.id, "cat:house").length >= 20);
  assert.ok(run(norse.id, "cat:title").length >= 20, "titles should fall back to the plain generator");
  assert.ok(run(norse.id, "cat:place:feature").length >= 20);
  assert.ok(run(child.id, "cat:place:feature").length >= 20);
  assert.ok(run(plain.id, "class:feminine").every(n => !/\s/.test(n.name)), "a plain language produced tradition-style names");
});
