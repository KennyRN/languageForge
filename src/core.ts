// core.ts — the host-neutral public surface of languageForge.
//
// Everything a host needs lives behind this one import: the naming engine, the lineage and
// contact operations, the markdown renderers, and the validated data tables. It has no
// dependency on Obsidian, the DOM, Node, or any filesystem, so the same module runs in the
// Obsidian plugin (via main.ts) and in a Tauri webview (storyForge plugin or standalone shell).
//
// Hosts own three things and nothing else: the UI, persistence of `Culture[]` and
// `ContactEdge[]` (plain JSON), and where rendered pages are written.
//
// Build: `npm run build:core` -> dist/languageforge-core.mjs (+ dist/types/*.d.ts).

export * from "./engine";
export * from "./history";
export {
  PHONETIC_PACKS, SEMANTIC_PACKS,
  type EffectFamily, type DriftDirection, type DriftAppliesTo,
  type TheophoricParticles, type PatronymicParticles, type EpithetParticles, type TraditionParticles,
} from "./data";

/** Bumped when the persisted shape of Culture / ContactEdge changes incompatibly, so a host
 *  can tell whether saved data needs migrating before handing it to the engine. */
export const CORE_SCHEMA_VERSION = 2;
