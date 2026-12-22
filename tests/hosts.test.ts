// Two structural guards.
//  1. The core must stay host-neutral, so it can run in a Tauri webview as well as Obsidian.
//  2. Engine features must be reachable from a UI. "Built but never called from main.ts" has
//     bitten this project repeatedly; an export is either wired or explicitly listed here.
import { test } from "node:test";
import assert from "node:assert/strict";
import { read } from "./helpers";

const CORE_FILES = ["src/core.ts", "src/engine.ts", "src/history.ts", "src/data.ts"];

test("core files import nothing from a host", () => {
  for (const f of CORE_FILES) {
    const src = read(f);
    const imports = [...src.matchAll(/from\s+"([^"]+)"/g)].map(m => m[1]);
    for (const spec of imports) assert.ok(spec.startsWith("./"), `${f} imports "${spec}"`);
    for (const banned of [/\bdocument\./, /\bwindow\./, /\brequire\(/, /\bprocess\./, /\blocalStorage\b/]) {
      assert.ok(!banned.test(src), `${f} uses ${banned}`);
    }
  }
});

// Engine functions that are deliberately not called by the Obsidian UI, with the reason.
const ENGINE_ONLY: Record<string, string> = {
  rngFrom: "utility for hosts and tests",
  syllabify: "utility for hosts and tests",
  pronounce: "used inside generation; exported for hosts",
  gateName: "used inside generation; exported for tests",
  applySemanticPacks: "used inside seeding",
  weightLabel: "used inside page rendering",
  generateClassEndings: "used inside class operations",
  resolveRootPool: "used inside generation",
  seedGenderClasses: "used inside seeding",
  ensureConceptsMinted: "used inside tradition generation",
  buildTraditionPersonal: "reached through generateTraditionBatch",
  buildTraditionPlace: "reached through generateTraditionBatch",
  buildTraditionHouse: "reached through generateTraditionBatch",
  traditionConceptUniverse: "reached through generateTraditionBatch",
  assembleMeaning: "reached through generateBatch",
  detectMood: "reached through reverseSeedCulture",
  isRomanisedName: "reached through parseImportInput",
  evolveWord: "used inside derivation, merging, aging and contact; exported for hosts",
  traceWord: "used inside glossary page rendering; exported for hosts",
  oneBreath: "used inside seeding and rename",
  reshuffleElements: "PENDING: 'reshuffle the sounds' has no button in the current UI",
  refreshSamples: "used inside every mutation",
  ageAt: "used inside periodText and stage naming",
  deriveCulture: "reached through deriveInTime",
  deriveAncestor: "reached through addAncestor",
  wavesForSpan: "reached through driftFor",
  cultureNote: "deprecated alias of renderLanguagePage",
};

test("every exported engine function is wired into the UI or listed as engine-only", () => {
  const engine = read("src/engine.ts") + read("src/history.ts");
  const ui = read("src/main.ts") + read("src/familyTreeView.ts");
  const exported = [...engine.matchAll(/^export function (\w+)/gm)].map(m => m[1]);
  assert.ok(exported.length > 30, "engine export scan found too little; has the file moved?");
  const unwired = exported.filter(name => !new RegExp(`\\b${name}\\b`).test(ui) && !(name in ENGINE_ONLY));
  assert.deepEqual(unwired, [], `engine exports with no UI caller: ${unwired.join(", ")}`);
  const stale = Object.keys(ENGINE_ONLY).filter(name => !exported.includes(name));
  assert.deepEqual(stale, [], `ENGINE_ONLY lists names the engine no longer exports: ${stale.join(", ")}`);
});

test("every place type and every tradition is selectable in the UI", () => {
  const ui = read("src/main.ts");
  for (const pt of ["settlement", "kingdom", "continent", "feature"]) {
    assert.ok(new RegExp(`placeType: "${pt}"`).test(ui), `place type "${pt}" is not offered`);
  }
  assert.ok(/NAMING_TRADITIONS/.test(ui), "traditions are not offered");
});
