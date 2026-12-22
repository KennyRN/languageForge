// engine.ts — the whole of languageForge's naming engine, pure and testable (no Obsidian imports).
// Implements: unified assembler (pack path + procedural path -> one joinery model),
// stable seeded minting with uniqueness check, capped multiplicity weighting,
// reverse-seeding from pasted names, pin-and-regenerate, pronunciation hints,
// the Step 6 gates (lite), and the culture card.

import {
  PHONETIC_PACKS, SEMANTIC_PACKS, DRIFT_PACKS, DriftPack, DriftStage, SoundChange, DriftWhen, TaggedConcept,
  NAMING_TRADITIONS, NamingTradition, NamingPattern, ToponymicGeneric, ContentPolicy, GenderProfile,
  HouseParticles,
} from "./data";
export {
  DRIFT_PACKS, DriftPack, DriftStage, SoundChange, DriftWhen, TaggedConcept,
  NAMING_TRADITIONS, NamingTradition, NamingPattern, ToponymicGeneric, ContentPolicy, GenderProfile,
  HouseParticles,
};

// ---------------------------------------------------------------- types

export type Mood = "harsh" | "soft" | "bright" | "grand" | "exotic";
export type Register = "ancient" | "balanced" | "modern";
export type Category = "personal" | "house" | "place" | "title";
export type Slot = "start" | "middle" | "end";
export type DriftLevel = "dialect" | "sister" | "distant";
// Structural axis (Gap 2), orthogonal to DriftLevel's intensity axis. "age" never produces
// a Culture (see ageCulture), so it has no place on this type — it's not a lineage label.
export type DriftMode = "family" | "family-contact";
/** How far a derivation drifts: a named level, or a number of sound-change waves (what a
 *  span of years works out to, see history.ts). */
export type DriftAmount = DriftLevel | number;

/** Years on the world's calendar. A language's recorded words are its words as they stood
 *  at `from`. No `to` means still in use. */
export interface Period { from: number; to?: number; }
/** liturgical: nobody's mother tongue, but still used in ritual or scholarship. */
export type LanguageStatus = "living" | "dead" | "liturgical";
/** stage: the same language later on (Old X to X). branch: a daughter that split off.
 *  merge: a blend of several. */
export type LineageRelation = "stage" | "branch" | "merge";

// Gap 4 — place sub-types, each with a default "drift depth": how many ancestor-hops back
// into a family's lineage to draw a place name's roots/elements from. Features are the
// oldest names on a map; settlements the newest.
export type PlaceType = "continent" | "kingdom" | "settlement" | "feature";
export const PLACE_TYPE_DRIFT_DEPTH: Record<PlaceType, number> = {
  feature: 3,
  continent: 2,
  kingdom: 1,
  settlement: 0,
};

export interface ElementSet { start: string[]; middle: string[]; end: string[]; }

export interface Root {
  form: string;
  meaning: string;
  origin: string;          // pack the concept came from
  weight: number;          // capped multiplicity: 1 normal, 2 common, 3 dominant, 0.5 rare (user demotion)
  tags: string[];          // from concept-packs.json's tag_vocabulary — drives contact-edge domain bias
  loanOrigin?: { donorCultureId: string; edgeId: string }; // set only for roots borrowed via a ContactEdge
  etyma?: Etymon[];        // the parent-language word(s) this one descends from; two or more = a blend
  irregular?: { expected: string }; // resisted this language's sound changes; `expected` is the regular outcome
}

/** A pointer to the word one step up the family tree. Stored, not inferred from `meaning`,
 *  because a parent can mint the same concept later without the two being related. */
export interface Etymon { cultureId: string; form: string; }

/** Frozen specimen on a culture page — regenerated only on material change via refreshSamples. */
export interface SampleName {
  name: string;
  pronunciation: string;
  category: Category;
  gloss?: string;
  className?: string;
}

export type GenerationMode = "sound" | "meaning" | "mixed";

export interface Culture {
  id: string;
  name: string;
  /** Optional English gloss of the culture/language display name. */
  translatedName?: string;
  seed: string;            // reproducibility anchor: subsets, mints and cards all derive from it
  mood: Mood;
  register: Register;
  familiarity: "familiar" | "alien";   // familiar = enumerated pack path; alien = procedural open-syllable path
  environment: string;
  elements: ElementSet;    // FROZEN sampled subsets — persisted so cohesion is reproducible
  middleChance: number;
  syllableRange: [number, number];
  stress: "initial" | "penult";
  roots: Root[];           // minted forms, stable across sessions
  appliedPacks: string[];
  registry: string[];      // accepted names — the project-level collision target
  fromNames?: string[];    // if reverse-seeded, the names the user pasted at creation
  importedNames?: string[]; // names later imported into an existing culture (QoL import)
  summary: string;
  sampleNames?: SampleName[]; // page specimens; read verbatim by renderLanguagePage
  classes?: NameClass[];   // personal-name lenses (gender + custom); seeded by seedGenderClasses
  gendered?: boolean;      // when false, feminine/masculine are hidden; neutral remains
  defaultGeneration?: GenerationMode; // default mixed — names carry meaning unless opted out
  parentIds?: string[];    // ids of the ancestor Culture(s): 1 = pure divergence, 2+ = contact/merge
  generation?: number;     // 0 for root cultures, max(parents' generation)+1 for derived ones
  driftLevel?: DriftLevel; // intensity preset used when deriving/merging from parentIds
  driftPackIds?: string[]; // sound-change pack(s) applied when deriving/merging (lineage display)
  driftProgress?: Record<string, number>; // per pack: how many rules this line has been through, root to here
  wear?: number;           // syllables the average root has lost since the proto-language
  soundChanges?: SoundChange[]; // FROZEN at derivation: the exact ordered laws that made this language from its parent(s)
  driftMode?: DriftMode;   // structural operation that produced this culture: family | family-contact
  period?: Period;         // undefined = undated
  status?: LanguageStatus; // undefined = living
  relation?: LineageRelation; // how it came from its parent(s); undefined for roots
  reconstructedFrom?: string; // id of the daughter this ancestor was worked out from, backwards
  driftWaves?: number;     // the amount of drift applied, in waves, when it was set by years
  traditionId?: string;    // key into NAMING_TRADITIONS; undefined = procedural generation
}

export interface GeneratedName {
  name: string;
  pronunciation: string;
  parts: { slot: Slot; element: string }[];
  category: Category;
  gloss?: string;          // etymology: "bright + wolf" or "wolf"
  roots?: { form: string; meaning: string }[]; // etymology of record (survives surface drift)
  className?: string;      // NameClass.id when generated under a class lens
}

/** Personal-name lens: ending signature + optional root policy + generation preference. */
export interface NameClass {
  id: string;
  label: string;
  kind: "gender" | "class";
  endingSource: "generate" | "inherit" | "manual";
  endings?: string[];
  inheritFrom?: string;
  rootPolicy?: {
    mode: "favour" | "lock";
    include: string[];
    exclude?: string[];
  };
  generation?: "sound" | "meaning" | "mixed";
  lengthLean?: number;
  sourceLanguageId?: string; // reserved for adoption residue (unused)
  note?: string;
}

export type ClassLean = "soft" | "hard" | "long" | "short" | "exotic";

// ---------------------------------------------------------------- seeded RNG

function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

function mulberry32(a: number): () => number {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Keeps ids short however deep a family goes. */
export const shortHash = (s: string): string => xmur3(s)().toString(36);

export function rngFrom(seed: string): () => number {
  return mulberry32(xmur3(seed)());
}

function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

function sample<T>(rng: () => number, arr: T[], n: number): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

// ---------------------------------------------------------------- phonology helpers

const VOWELS = new Set("aeiou");
const SONORANTS = new Set("lrn");
const LEGAL_ONSETS = new Set([
  ..."bcdfghjklmnpqrstvwz", "sh", "ch", "th", "wh", "qu",
  "bl", "br", "cl", "cr", "dr", "dw", "fl", "fr", "gl", "gr", "gn",
  "kl", "kr", "pl", "pr", "sc", "sk", "sl", "sm", "sn", "sp", "st", "sw", "tr", "tw",
  "scr", "skr", "spl", "spr", "str", "shr", "thr", "squ",
]);

// Whole-name connotation cull (contains-match, curated small; extend freely).
const NAME_BLOCKLIST = ["obam", "hitler", "stalin", "noel", "jesus", "allah", "satan"];

const isVowel = (c: string, i: number) => VOWELS.has(c) || (c === "y" && i > 0);

/** Split a lowercase string into syllables using maximal-onset against LEGAL_ONSETS. */
export function syllabify(word: string): string[] {
  const w = word.toLowerCase();
  const nuclei: [number, number][] = [];
  let i = 0;
  while (i < w.length) {
    if (isVowel(w[i], i)) {
      let j = i;
      while (j < w.length && isVowel(w[j], j)) j++;
      nuclei.push([i, j]);
      i = j;
    } else i++;
  }
  if (nuclei.length <= 1) return [w];
  const sylls: string[] = [];
  let startIdx = 0;
  for (let n = 0; n < nuclei.length - 1; n++) {
    const clusterStart = nuclei[n][1];
    const clusterEnd = nuclei[n + 1][0];
    const cluster = w.slice(clusterStart, clusterEnd);
    // maximal onset: give the longest legal onset to the next syllable
    let onsetLen = 0;
    for (let len = Math.min(3, cluster.length); len >= 1; len--) {
      if (LEGAL_ONSETS.has(cluster.slice(cluster.length - len))) { onsetLen = len; break; }
    }
    if (cluster.length === 1) onsetLen = 1;
    if (onsetLen === 0) onsetLen = 1; // unsplittable run: give one consonant to the onset regardless
    const boundary = clusterEnd - onsetLen;
    sylls.push(w.slice(startIdx, boundary));
    startIdx = boundary;
  }
  sylls.push(w.slice(startIdx));
  return sylls.filter(s => s.length > 0);
}

// ---------------------------------------------------------------- pronunciation hints

const NUCLEUS_MAP: Record<string, string> = {
  ae: "ay", ai: "eye", ei: "ay", ey: "ay", oi: "oy", oy: "oy", au: "ow",
  eu: "yoo", ou: "oo", ui: "wee", ua: "wah", oe: "oh", ao: "ah-oh", io: "ee-oh",
  ia: "ee-ah", ea: "ay-ah", aio: "ay-oh", oa: "oh-ah", ya: "yah", yo: "yoh",
};

function respellSyllable(syl: string, isFinal: boolean): string {
  let s = syl;
  // c softens before front vowels
  s = s.replace(/c(?=[ei])/g, "s").replace(/c/g, "k").replace(/qu/g, "kw");
  // find nucleus
  let n0 = -1, n1 = -1;
  for (let i = 0; i < s.length; i++) {
    if (isVowel(s[i], i)) { if (n0 < 0) n0 = i; n1 = i + 1; } else if (n0 >= 0) break;
  }
  if (n0 < 0) return s;
  const onset = s.slice(0, n0), nucleus = s.slice(n0, n1), coda = s.slice(n1);
  if (coda.startsWith("r") && ["ai", "ei", "ae", "oi", "eir", "air"].includes(nucleus)) {
    return onset + nucleus + coda; // air/eir/oir already read naturally as written
  }
  let spoken = NUCLEUS_MAP[nucleus] ?? NUCLEUS_MAP[nucleus.replace(/y/g, "i")];
  if (!spoken) {
    const open = coda.length === 0;
    const v = nucleus.replace(/y/g, "i");
    if (open) spoken = ({ a: "ah", e: isFinal ? "eh" : "eh", i: "ee", o: "oh", u: "oo" } as Record<string, string>)[v] ?? v;
    else spoken = ({ a: "a", e: "e", i: "i", o: "o", u: "u" } as Record<string, string>)[v] ?? v;
  }
  return onset + spoken + coda;
}

/** "Vaelen" -> "VAY-len" (stress per culture). */
export function pronounce(name: string, stress: "initial" | "penult" = "initial"): string {
  const sylls = syllabify(name);
  const stressIdx = sylls.length <= 1 ? 0
    : stress === "initial" ? 0
    : Math.max(0, sylls.length - 2);
  return sylls
    .map((s, i) => {
      const spoken = respellSyllable(s, i === sylls.length - 1);
      return i === stressIdx ? spoken.toUpperCase() : spoken.toLowerCase();
    })
    .join("-");
}

// ---------------------------------------------------------------- gates (name-level, lite)

function hasUnstressedOpenMedialU(name: string): boolean {
  const sylls = syllabify(name);
  for (let i = 1; i < sylls.length - 1; i++) {
    const s = sylls[i];
    if (s.endsWith("u") && !s.endsWith("au") && !s.endsWith("eu") && !s.endsWith("ou")) return true;
  }
  return false;
}

function medialVowelRun3(name: string): boolean {
  return /[aeiou]{3}/.test(name.toLowerCase().slice(1));
}

function levenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[][] = Array.from(
    { length: a.length + 1 },
    (_, i) => [i, ...new Array<number>(b.length).fill(0)],
  );
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

export interface GateResult { pass: boolean; reason?: string; }

export function gateName(
  name: string,
  culture: Culture,
  parts: { slot: Slot; element: string }[],
  sessionNames: Set<string>,
  opts: { rootCount?: number } = {},
): GateResult {
  const lower = name.toLowerCase();
  // echo filter: same element twice, or repeated syllable at a seam
  const els = parts.map(p => p.element.toLowerCase().replace(/^-/, ""));
  if (new Set(els).size !== els.length) return { pass: false, reason: "element repeated" };
  for (let i = 0; i < els.length - 1; i++) {
    const a = els[i], b = els[i + 1];
    if (a.slice(-2) === b.slice(0, 2) && a.length > 1 && b.length > 1) return { pass: false, reason: "seam echo" };
  }
  if (/(.{2,3})\1/.test(lower)) return { pass: false, reason: "internal stutter" };
  if (/([bcdfghjklmnpqrstvwz])\1[bcdfghjklmnpqrstvwz]/.test(lower)) return { pass: false, reason: "welded triple cluster" }; // Kor+rka = "rrk"
  if (hasUnstressedOpenMedialU(lower)) return { pass: false, reason: "unstressed medial U" };
  if (medialVowelRun3(lower)) return { pass: false, reason: "vowel pile-up" };
  if (NAME_BLOCKLIST.some(b => lower.includes(b))) return { pass: false, reason: "connotation collision" };
  const sylls = syllabify(lower).length;
  const [lo, hi] = culture.syllableRange;
  // Length slack scales with how many meaning-bearing roots the name carries. A genuine
  // compound is EXPECTED to run longer, so each extra root buys a syllable of headroom (capped at two).
  // The count is passed explicitly by meaning-mode assembly; without it the legacy rule
  // applies (a stem+ending may run one longer), so sound-mode names keep their tight profile.
  const legacySlack = parts.length === 2 && parts.every(p => p.slot === "start" || p.slot === "end") && parts[0].element.length >= 3 ? 1 : 0;
  const slack = (opts.rootCount ?? 0) >= 2 ? Math.min(opts.rootCount! - 1, 2) : legacySlack;
  if (sylls < lo || sylls > hi + slack) return { pass: false, reason: "length outside profile" };
  if (sessionNames.has(lower)) return { pass: false, reason: "duplicate in batch" };
  for (const r of culture.registry) {
    if (levenshtein(lower, r.toLowerCase()) <= 1) return { pass: false, reason: "collides with registry" };
  }
  return { pass: true };
}

// ---------------------------------------------------------------- two element sources, one assembler

const PROCEDURAL_CONSONANTS: Record<Mood, string[]> = {
  harsh:  ["k", "g", "t", "d", "b", "r", "z", "k", "g", "t"],
  soft:   ["l", "m", "n", "r", "s", "v", "l", "m", "n"],
  bright: ["s", "sh", "t", "s", "k", "z", "s", "sh"],
  grand:  ["m", "n", "d", "r", "l", "th", "m", "n", "d"],
  exotic: ["v", "z", "n", "j", "k", "ts", "v", "n"],
};
const PROCEDURAL_VOWELS: Record<Mood, string[]> = {
  harsh:  ["a", "o", "u", "a", "o"],
  soft:   ["a", "e", "i", "a", "e", "ia"],
  bright: ["i", "e", "i", "e", "a"],
  grand:  ["a", "o", "a", "o", "au"],
  exotic: ["ae", "oi", "a", "ei", "ai", "u"],
};

/** Procedural path: build gate-clean open-syllable elements from a small inventory.
 *  Feeds the SAME joinery model as the enumerated packs. */
function buildProceduralElements(rng: () => number, mood: Mood): ElementSet {
  const C = PROCEDURAL_CONSONANTS[mood], V = PROCEDURAL_VOWELS[mood];
  const mk = new Set<string>();
  const starts: string[] = [], middles: string[] = [], ends: string[] = [];
  const cv = () => pick(rng, C) + pick(rng, V);
  let guard = 0;
  while (starts.length < 10 && guard++ < 200) {
    const el = (rng() < 0.2 ? pick(rng, V.filter(v => v[0] !== "u" && v[0] !== "o")) : cv());
    const cap = el[0].toUpperCase() + el.slice(1);
    if (!mk.has(cap) && !/[aeiou]{3}/.test(el)) { mk.add(cap); starts.push(cap); }
  }
  guard = 0;
  while (middles.length < 8 && guard++ < 200) {
    const el = cv();
    if (!mk.has(el) && !el.endsWith("u")) { mk.add(el); middles.push(el); }
  }
  guard = 0;
  while (ends.length < 5 && guard++ < 200) {
    const coda = rng() < 0.4 ? pick(rng, ["n", "r", "l", "th", "s"]) : "";
    const el = "-" + cv() + coda;
    if (!mk.has(el)) { mk.add(el); ends.push(el); }
  }
  return { start: starts, middle: middles, end: ends };
}

/** Pack path: sample a frozen subset from the mood's enumerated pack —
 *  wide starts for distinctiveness, TIGHT endings for cohesion. */
function samplePackElements(rng: () => number, mood: Mood): ElementSet {
  const p = PHONETIC_PACKS[mood];
  return {
    start: sample(rng, p.start, 10),
    middle: sample(rng, p.middle, 8),
    end: sample(rng, p.end, 5),
  };
}

// ---------------------------------------------------------------- culture seeding

export interface SeedTraits {
  name?: string;           // optional — when omitted, seedCulture mints a native placeholderName
  mood: Mood;
  register: Register;
  familiarity: "familiar" | "alien";
  environment: string;
  packs: string[];         // thematic semantic packs; core is always applied
  seed?: string;
  traditionId?: string;    // optional naming tradition (key into NAMING_TRADITIONS)
}

export const ENV_DEFAULT_PACK: Record<string, string> = {
  desert: "desert", mountain: "mountain", forest: "forest",
  coastal: "seafaring", urban: "mercantile",
};

export function seedCulture(traits: SeedTraits): Culture {
  const givenName = traits.name?.trim() || "";
  const seed = traits.seed ?? `${givenName || "culture"}::${Date.now().toString(36)}`;
  const rng = rngFrom(seed + "::elements");
  const elements = traits.familiarity === "alien"
    ? buildProceduralElements(rng, traits.mood)
    : samplePackElements(rng, traits.mood);

  const syllableRange: [number, number] =
    traits.register === "ancient" ? [3, 5] : traits.register === "modern" ? [2, 3] : [2, 4];

  const culture: Culture = {
    id: seed,
    name: givenName || "Untitled",
    seed,
    mood: traits.mood,
    register: traits.register,
    familiarity: traits.familiarity,
    environment: traits.environment,
    elements,
    middleChance: traits.register === "ancient" ? 0.7 : traits.register === "modern" ? 0.3 : 0.45,
    syllableRange,
    stress: traits.mood === "grand" || traits.register === "ancient" ? "penult" : "initial",
    roots: [],
    appliedPacks: [],
    registry: [],
    summary: "",
    defaultGeneration: "mixed",
  };
  if (traits.traditionId && NAMING_TRADITIONS[traits.traditionId]) culture.traditionId = traits.traditionId;

  const packs = new Set(traits.packs);
  const envPack = ENV_DEFAULT_PACK[traits.environment];
  if (envPack) packs.add(envPack);
  applySemanticPacks(culture, [...packs]);
  if (!givenName) culture.name = placeholderName(culture);
  seedGenderClasses(culture);
  refreshSamples(culture);
  culture.summary = oneBreath(culture);
  return culture;
}

// ---------------------------------------------------------------- minting (stable, unique, capped weights)

/** Mint one concept into a native form. Deterministic for (culture.seed, concept). */
function mintForm(culture: Culture, concept: string, existing: string[]): string {
  const rng = rngFrom(`${culture.seed}::mint::${concept}`);
  const { start, middle, end } = culture.elements;
  for (let attempt = 0; attempt < 14; attempt++) {
    const long = attempt >= 8; // widen on repeated collision
    let form = pick(rng, start).toLowerCase();
    if (rng() < (long ? 0.9 : 0.35)) form += pick(rng, middle);
    if (rng() < 0.5) form += pick(rng, end).replace(/^-/, "");
    form = form.replace(/[aeiou]{3,}/g, m => m.slice(0, 2)); // repair rare pile-ups
    if (form.length < 3 || form.length > 9) continue;
    // mint-time uniqueness: near-identical forms are cheaper to catch here than to debug in output
    if (existing.every(f => levenshtein(form, f) >= 2)) return form;
  }
  return pick(rng, start).toLowerCase() + pick(rng, middle) + pick(rng, end).replace(/^-/, "");
}

/** Apply core + chosen thematic packs. Weights use CAPPED multiplicity:
 *  weight = number of applied packs containing the concept, capped at 3.
 *  Displayed to users only as rare / normal / common / dominant, never raw counts. */
export function applySemanticPacks(culture: Culture, packNames: string[]): void {
  const applied = ["core", ...packNames.filter(p => p !== "core" && SEMANTIC_PACKS[p])];
  culture.appliedPacks = applied;
  const weightOf = new Map<string, { w: number; origin: string; tags: string[] }>();
  for (const packName of applied) {
    for (const { concept, tags } of SEMANTIC_PACKS[packName].concepts) {
      const cur = weightOf.get(concept);
      if (cur) cur.w = Math.min(3, cur.w + 1);
      else weightOf.set(concept, { w: 1, origin: packName, tags });
    }
  }
  const existingByMeaning = new Map(culture.roots.map(r => [r.meaning, r]));
  const forms = culture.roots.map(r => r.form);
  const roots: Root[] = [];
  for (const [meaning, { w, origin, tags }] of weightOf) {
    const prior = existingByMeaning.get(meaning);
    // mints are stable: never re-mint the form, but tags aren't part of that promise —
    // refresh them from the current data so reapplying packs keeps them in sync.
    if (prior) { prior.weight = prior.weight === 0.5 ? 0.5 : w; prior.tags = tags; roots.push(prior); continue; }
    const form = mintForm(culture, meaning, forms);
    forms.push(form);
    roots.push({ form, meaning, origin, weight: w, tags });
  }
  culture.roots = roots;
}

export function weightLabel(w: number): string {
  return w >= 3 ? "dominant" : w >= 2 ? "common" : w >= 1 ? "normal" : "rare";
}

// ---------------------------------------------------------------- naming traditions

// Module-load index over SEMANTIC_PACKS — a complete substitute for concept-packs.json's
// tag_vocabulary (every declared tag is used, every used tag is declared), so scanning the
// packs once here covers the same ground as the Python validator's build_index(C).
const TAG_TO_CONCEPTS = new Map<string, Set<string>>();
const CONCEPT_TAGS = new Map<string, string[]>();
const CONCEPT_ORIGIN = new Map<string, string>();
const ALL_CONCEPTS = new Set<string>();
for (const [packName, pack] of Object.entries(SEMANTIC_PACKS)) {
  for (const { concept, tags } of pack.concepts) {
    ALL_CONCEPTS.add(concept);
    if (!CONCEPT_TAGS.has(concept)) { CONCEPT_TAGS.set(concept, tags); CONCEPT_ORIGIN.set(concept, packName); }
    for (const t of tags) {
      if (!TAG_TO_CONCEPTS.has(t)) TAG_TO_CONCEPTS.set(t, new Set());
      TAG_TO_CONCEPTS.get(t)!.add(concept);
    }
  }
}

/** tokens = pack names, tag names, or literal concepts -> resolved concept set.
 *  Faithful port of naming_traditions_validator.py's resolve(); pack name wins over tag
 *  if a token happens to be both (matches the validator's own documented ambiguity). */
function resolveTokens(tokens: string[]): Set<string> {
  const out = new Set<string>();
  for (const t of tokens) {
    if (SEMANTIC_PACKS[t]) { for (const c of SEMANTIC_PACKS[t].concepts) out.add(c.concept); }
    else if (TAG_TO_CONCEPTS.has(t)) { for (const c of TAG_TO_CONCEPTS.get(t)!) out.add(c); }
    else if (ALL_CONCEPTS.has(t)) out.add(t);
  }
  return out;
}

/** Port of naming_traditions_validator.py's policy_pool(). */
function policyPool(policy: ContentPolicy): Set<string> {
  const inc = [...(policy.favour ?? []), ...(policy.lock ?? [])];
  const pool = inc.length ? resolveTokens(inc) : new Set<string>();
  if (policy.exclude?.length) { for (const c of resolveTokens(policy.exclude)) pool.delete(c); }
  return pool;
}

// ---------------------------------------------------------------- name classes (gender + custom)

function endingLeanScore(end: string, lean: ClassLean): number {
  const core = end.replace(/^-/, "").toLowerCase();
  if (!core) return 0;
  const last = core[core.length - 1];
  const softFinal = "aeioulrnmy".includes(last);
  const hardFinal = "ktdgbpr".includes(last);
  switch (lean) {
    case "soft": return softFinal ? 3 : 0;
    case "hard": return hardFinal ? 3 : softFinal ? 0 : 1;
    case "long": return core.length >= 4 ? 3 : core.length >= 3 ? 1 : 0;
    case "short": return core.length <= 3 ? 3 : 0;
    case "exotic": return /[zxqjw]/.test(core) ? 3 : /y/.test(core) ? 1 : 0;
  }
}

/** Mint a distinctive ending signature under a phonaesthetic lean, from the culture's pool. */
export function generateClassEndings(
  culture: Culture,
  lean: ClassLean,
  count = 4,
  salt = "",
): string[] {
  const rng = rngFrom(`${culture.seed}::class-ends::${lean}::${salt}`);
  const pool = [...culture.elements.end];
  for (const e of PHONETIC_PACKS[culture.mood]?.end ?? []) {
    if (!pool.some(p => p.toLowerCase() === e.toLowerCase())) pool.push(e);
  }
  // When the culture's own ends don't distinguish the lean (e.g. soft mood + hard class),
  // mint a few from the culture's consonants so genders still diverge audibly.
  const cons = [...new Set(
    [...culture.elements.start, ...culture.elements.middle].join("").toLowerCase().replace(/[^bcdfghjklmnpqrstvwxyz]/g, "").split(""),
  )].filter(c => c.length === 1);
  const softVowels = ["a", "ae", "ia", "ie", "e"];
  const hardFinals = ["k", "r", "n", "d", "th", "g", "t"];
  for (let i = 0; i < 6; i++) {
    const c0 = pick(rng, cons.length ? cons : ["n", "l", "r"]);
    if (lean === "soft" || lean === "long") {
      pool.push(`-${c0}${pick(rng, softVowels)}`);
    } else if (lean === "hard") {
      pool.push(`-${c0}${pick(rng, softVowels).slice(0, 1)}${pick(rng, hardFinals)}`);
    } else if (lean === "short") {
      pool.push(`-${c0}${pick(rng, ["a", "e", "i"])}`);
    } else {
      pool.push(`-${pick(rng, ["z", "x", "j", "q"])}${pick(rng, softVowels)}`);
    }
  }
  const scored = pool
    .map(e => ({ e, s: endingLeanScore(e, lean) + rng() }))
    .sort((a, b) => b.s - a.s);
  const picked: string[] = [];
  for (const { e } of scored) {
    if (picked.length >= count) break;
    const norm = e.startsWith("-") ? e : `-${e}`;
    if (!picked.some(p => p.toLowerCase() === norm.toLowerCase())) picked.push(norm);
  }
  while (picked.length < Math.min(count, culture.elements.end.length)) {
    const e = culture.elements.end[picked.length % culture.elements.end.length];
    if (!picked.some(p => p.toLowerCase() === e.toLowerCase())) picked.push(e);
  }
  return picked;
}

/** Resolve endings for a class (generate/manual store on the class; inherit walks siblings). */
export function resolveClassEndings(culture: Culture, cls: NameClass, seen = new Set<string>()): string[] {
  if (seen.has(cls.id)) return culture.elements.end;
  seen.add(cls.id);
  if (cls.endingSource === "inherit" && cls.inheritFrom) {
    const parent = culture.classes?.find(c => c.id === cls.inheritFrom);
    if (parent) return resolveClassEndings(culture, parent, seen);
  }
  if (cls.endings?.length) return cls.endings;
  return culture.elements.end;
}

/**
 * Expand pack ids / tags / concepts, apply include−exclude.
 * favour → weight-up those roots; lock → filter to them (falls back to favour if too few).
 */
export function resolveRootPool(
  culture: Culture,
  policy: NonNullable<NameClass["rootPolicy"]>,
): { roots: Root[]; fellBack: boolean } {
  const expand = (token: string): Set<string> => {
    const concepts = new Set<string>();
    const pack = SEMANTIC_PACKS[token];
    if (pack) for (const { concept } of pack.concepts) concepts.add(concept);
    const tagged = TAG_TO_CONCEPTS.get(token);
    if (tagged) for (const c of tagged) concepts.add(c);
    for (const r of culture.roots) {
      if (r.tags?.includes(token) || r.meaning === token) concepts.add(r.meaning);
    }
    if (ALL_CONCEPTS.has(token)) concepts.add(token);
    return concepts;
  };

  const included = new Set<string>();
  for (const t of policy.include) for (const c of expand(t)) included.add(c);
  for (const t of policy.exclude ?? []) for (const c of expand(t)) included.delete(c);

  if (policy.mode === "lock") {
    const locked = culture.roots.filter(r => included.has(r.meaning));
    if (locked.length < 2) {
      const favoured = culture.roots.map(r =>
        included.has(r.meaning) ? { ...r, weight: Math.min(3, r.weight + 1) } : { ...r },
      );
      return { roots: favoured, fellBack: true };
    }
    return { roots: locked, fellBack: false };
  }

  const favoured = culture.roots.map(r =>
    included.has(r.meaning) ? { ...r, weight: Math.min(3, r.weight + 1) } : { ...r },
  );
  return { roots: favoured, fellBack: false };
}

/** Populate feminine / masculine / neutral with default endings + root policies. */
export function seedGenderClasses(culture: Culture): void {
  if (culture.gendered === undefined) culture.gendered = true;
  culture.classes = [
    {
      id: "feminine",
      label: "feminine",
      kind: "gender",
      endingSource: "generate",
      endings: generateClassEndings(culture, "soft", 4, "feminine"),
      rootPolicy: { mode: "favour", include: ["flora", "hearth", "virtue"], exclude: ["tree"] },
      generation: "mixed",
    },
    {
      id: "masculine",
      label: "masculine",
      kind: "gender",
      endingSource: "generate",
      endings: generateClassEndings(culture, "hard", 4, "masculine"),
      rootPolicy: { mode: "favour", include: ["forest", "sea", "strength"] },
      generation: "mixed",
    },
    {
      id: "neutral",
      label: "neutral",
      kind: "gender",
      endingSource: "generate",
      endings: culture.elements.end.slice(),
    },
  ];
}

/** Migration helper — run once for cultures saved before name classes. */
export function ensureCultureClasses(culture: Culture): boolean {
  let changed = false;
  if (culture.defaultGeneration === undefined) {
    culture.defaultGeneration = "mixed";
    changed = true;
  }
  if (culture.classes?.length) {
    if (culture.gendered === undefined) culture.gendered = true;
    return changed;
  }
  seedGenderClasses(culture);
  return true;
}

/** Classes offered in UI / generation (respects gendered toggle). */
export function visibleClasses(culture: Culture): NameClass[] {
  ensureCultureClasses(culture);
  const all = culture.classes ?? [];
  if (culture.gendered === false) {
    return all.filter(c => !(c.kind === "gender" && (c.id === "feminine" || c.id === "masculine")));
  }
  return all;
}

function slugClassId(label: string, culture: Culture): string {
  let base = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "class";
  let id = base;
  let n = 2;
  while (culture.classes?.some(c => c.id === id)) {
    id = `${base}-${n++}`;
  }
  return id;
}

export function addClass(culture: Culture, label: string, lean: ClassLean = "soft"): NameClass {
  ensureCultureClasses(culture);
  const id = slugClassId(label, culture);
  const cls: NameClass = {
    id,
    label: label.trim() || id,
    kind: "class",
    endingSource: "generate",
    endings: generateClassEndings(culture, lean, 4, id),
    generation: "mixed",
  };
  culture.classes!.push(cls);
  return cls;
}

export function editClass(culture: Culture, id: string, patch: Partial<NameClass>): NameClass | null {
  ensureCultureClasses(culture);
  const cls = culture.classes?.find(c => c.id === id);
  if (!cls) return null;
  const { id: _ignore, ...rest } = patch;
  void _ignore;
  Object.assign(cls, rest);
  return cls;
}

export function removeClass(culture: Culture, id: string): boolean {
  if (!culture.classes) return false;
  const before = culture.classes.length;
  culture.classes = culture.classes.filter(c => c.id !== id);
  for (const c of culture.classes) {
    if (c.inheritFrom === id) {
      c.inheritFrom = undefined;
      if (c.endingSource === "inherit") {
        c.endingSource = "generate";
        c.endings = generateClassEndings(culture, "soft", 4, c.id);
      }
    }
  }
  return culture.classes.length < before;
}

export function regenerateClassEndings(culture: Culture, id: string, lean: ClassLean): NameClass | null {
  const cls = culture.classes?.find(c => c.id === id);
  if (!cls) return null;
  cls.endingSource = "generate";
  cls.inheritFrom = undefined;
  cls.endings = generateClassEndings(culture, lean, 4, `${id}::${Date.now().toString(36)}`);
  return cls;
}

/** One or two live specimens for a class (for the language page table). */
export function classSpecimens(culture: Culture, classId: string, n = 2): string[] {
  return generateBatch(culture, "personal", n, undefined, classId, rngFrom(`${culture.seed}::class-sample::${classId}`))
    .map(g => g.gloss ? `${g.name} (${g.gloss})` : g.name);
}


function pickFrom<T>(rng: () => number, set: Set<T>): T {
  return pick(rng, [...set].sort());
}

/** Mint (via the existing mintForm, respecting stable-minting for anything already present)
 *  any concept not yet in culture.roots, mutating culture.roots directly — additive, same
 *  pattern as acceptLoanedRoots. Returns whether anything was actually added, so callers can
 *  decide whether a persist is warranted. */
export function ensureConceptsMinted(culture: Culture, concepts: Iterable<string>): boolean {
  const existingByMeaning = new Map(culture.roots.map(r => [r.meaning, r]));
  const forms = culture.roots.map(r => r.form);
  let added = false;
  for (const concept of concepts) {
    if (existingByMeaning.has(concept)) continue;
    const form = mintForm(culture, concept, forms);
    forms.push(form);
    const root: Root = {
      form, meaning: concept,
      origin: CONCEPT_ORIGIN.get(concept) ?? "tradition",
      weight: 1,
      tags: CONCEPT_TAGS.get(concept) ?? [],
    };
    culture.roots.push(root);
    existingByMeaning.set(concept, root);
    added = true;
  }
  return added;
}

/** Real-form lookup for a concept already ensured minted (see ensureConceptsMinted). Falls
 *  back to an ad-hoc mint if called before minting — safe (mintForm is deterministic per
 *  culture.seed+concept+existing-forms) but that fallback form won't be a persisted Root,
 *  so callers should always pre-mint the full pool a generation pass could touch. */
function formOf(culture: Culture, concept: string): string {
  const r = culture.roots.find(r => r.meaning === concept);
  return r ? r.form : mintForm(culture, concept, culture.roots.map(r => r.form));
}

function intersectSets<T>(a: Set<T>, b: Set<T>): Set<T> {
  const out = new Set<T>();
  for (const x of a) if (b.has(x)) out.add(x);
  return out;
}

function weightedPatternType(rng: () => number, patterns: NamingPattern[]): string {
  const total = patterns.reduce((t, p) => t + p.weight, 0);
  let x = rng() * total;
  for (const p of patterns) { x -= p.weight; if (x <= 0) return p.type; }
  return patterns[patterns.length - 1].type;
}

function traditionGenderPool(tradition: NamingTradition, gender: "masculine" | "feminine" | "neutral", content: Set<string>): Set<string> {
  const themes = tradition.genders[gender]?.themes ?? [];
  const resolved = themes.length ? resolveTokens(themes) : new Set<string>();
  return resolved.size > 0 ? resolved : content;
}

/** Result shape for every tradition-pattern builder: `name` is the full rendered string
 *  (possibly multi-word — surnames/epithets/particles may add literal, ungated words);
 *  `headWord`/`parts` are the single fused portion actually built from real culture
 *  phonology, which is what gateName checks (see generateTraditionBatch). */
interface TraditionBuild {
  name: string;
  headWord: string;
  parts: { slot: Slot; element: string }[];
  gloss?: string;
}

/** Port of naming_traditions_validator.py's given(). Note: "single" and "epithet" pattern
 *  types share the same plain-concept-pick fallback — the reference has no dedicated
 *  epithet case here; epithet's only effect is the independent append in
 *  buildTraditionPersonal. */
function buildGiven(
  rng: () => number, culture: Culture, tradition: NamingTradition,
  content: Set<string>, gender: "masculine" | "feminine" | "neutral",
): { headWord: string; parts: { slot: Slot; element: string }[]; gloss: string } {
  const type = weightedPatternType(rng, tradition.patterns.personal);
  const gp = traditionGenderPool(tradition, gender, content);
  if (type === "dithematic") {
    const c1 = pickFrom(rng, content);
    const c2 = pickFrom(rng, gp);
    const f1 = formOf(culture, c1);
    const f2raw = formOf(culture, c2).replace(/-/g, "").toLowerCase();
    return {
      headWord: cap(f1) + f2raw,
      parts: [{ slot: "start", element: f1 }, { slot: "end", element: f2raw }],
      gloss: `${c1}-${c2}`,
    };
  }
  if (type === "theophoric" && tradition.particles?.theophoric) {
    const sacBase = resolveTokens(["sacred", "celestial"]);
    const sacIntersect = intersectSets(sacBase, content);
    const sac = sacIntersect.size > 0 ? sacIntersect : resolveTokens(["sacred"]);
    const s = pickFrom(rng, sac);
    const relations = tradition.particles.theophoric.relations;
    const rk = pick(rng, Object.keys(relations));
    const f = formOf(culture, s);
    return {
      headWord: cap(f) + relations[rk],
      parts: [{ slot: "start", element: f }, { slot: "end", element: "-" + relations[rk] }],
      gloss: `${s}-${rk}`,
    };
  }
  const c = pickFrom(rng, gp);
  const f = formOf(culture, c);
  return { headWord: cap(f), parts: [{ slot: "start", element: f }], gloss: c };
}

/** Shared by surname()'s house-fallback branch and standalone house-name generation —
 *  faithful port of the Python's clan/occupational/locative/default branching. */
function buildHouseWord(
  rng: () => number, culture: Culture, content: Set<string>, type: string, hpart: HouseParticles,
): { text: string; headWord: string; parts: { slot: Slot; element: string }[] } {
  if (type === "clan" || type === "clan-patronymic") {
    const c = pickFrom(rng, content);
    const f = formOf(culture, c);
    const prefix = hpart.prefix ?? "Mac";
    const text = prefix + cap(f);
    return { text, headWord: text, parts: [{ slot: "start", element: prefix }, { slot: "end", element: "-" + f }] };
  }
  if (type === "occupational") {
    const craft = resolveTokens(["craft", "trade"]);
    const pool = craft.size > 0 ? craft : content;
    const c = pickFrom(rng, pool);
    const f = formOf(culture, c);
    const affix = (hpart.affix ?? "").replace(/^-/, "");
    const text = cap(f) + affix;
    const parts: { slot: Slot; element: string }[] = affix
      ? [{ slot: "start", element: f }, { slot: "end", element: "-" + affix }]
      : [{ slot: "start", element: f }];
    return { text, headWord: text, parts };
  }
  if (type === "locative") {
    const c = pickFrom(rng, content);
    const f = formOf(culture, c);
    const text = "of " + cap(f);
    return { text, headWord: cap(f), parts: [{ slot: "start", element: f }] };
  }
  // founder-line / gens / patronymic-as-house-type default
  const c = pickFrom(rng, content);
  const f = formOf(culture, c);
  const affix = (hpart.affix ?? "").replace(/^-/, "");
  const text = cap(f) + affix;
  const parts: { slot: Slot; element: string }[] = affix
    ? [{ slot: "start", element: f }, { slot: "end", element: "-" + affix }]
    : [{ slot: "start", element: f }];
  return { text, headWord: text, parts };
}

/** Port of naming_traditions_validator.py's surname(). */
function buildSurname(
  rng: () => number, culture: Culture, tradition: NamingTradition,
  content: Set<string>, gender: "masculine" | "feminine" | "neutral",
): { text: string } {
  const genderProfile = tradition.genders[gender];
  const affix = genderProfile?.patronymicAffix;
  if (affix && tradition.particles?.patronymic) {
    const parentConcept = pickFrom(rng, content);
    const parentForm = formOf(culture, parentConcept);
    if (affix.startsWith("-")) {
      const genitive = tradition.particles.patronymic.genitive ?? "";
      const text = cap(parentForm) + genitive + affix.slice(1);
      return { text };
    }
    return { text: affix + " " + cap(parentForm) };
  }
  const housePatterns = tradition.patterns.house.length ? tradition.patterns.house : [{ type: "founder-line", weight: 1 }];
  const type = housePatterns[0].type;
  const hpart = tradition.particles?.house ?? {};
  return buildHouseWord(rng, culture, content, type, hpart);
}

/** Personal names: given name (gated) + optional surname + optional epithet, per
 *  surnameRate and whether "epithet" appears in patterns.personal. Only the given name's
 *  headWord/parts are gated (scope decision: gateName's syllable/echo checks are tuned for
 *  one word; surname/epithet are still built from real minted forms, just not re-gated). */
export function buildTraditionPersonal(
  rng: () => number, culture: Culture, tradition: NamingTradition,
  gender: "masculine" | "feminine" | "neutral",
): TraditionBuild {
  const content = policyPool(tradition.contentPolicy);
  const given = buildGiven(rng, culture, tradition, content, gender);
  const words = [given.headWord];
  if (rng() < (tradition.surnameRate ?? 0)) {
    words.push(buildSurname(rng, culture, tradition, content, gender).text);
  }
  if (tradition.patterns.personal.some(p => p.type === "epithet") && rng() < 0.4) {
    const article = tradition.particles?.epithet?.article ?? "";
    const traitBase = resolveTokens(["light", "beast", "virtue", "strength"]);
    const traitIntersect = intersectSets(traitBase, content);
    const traitPool = traitIntersect.size > 0 ? traitIntersect : content;
    const c = pickFrom(rng, traitPool);
    const traitCap = cap(formOf(culture, c));
    words.push((article + " " + traitCap).trim());
  }
  return { name: words.join(" "), headWord: given.headWord, parts: given.parts, gloss: given.gloss };
}

function applyGeneric(baseForm: string, g: ToponymicGeneric): string {
  const s = g.position === "suffix" ? cap(baseForm) + g.form : cap(g.form) + baseForm.toLowerCase();
  return s.length ? s[0].toUpperCase() + s.slice(1) : s;
}

/** Places: the reference demo() never actually consults patterns.place's weighted types —
 *  it always picks a random toponymic generic + a random content concept. Mirrored exactly
 *  here. Continent/kingdom have no generics in any of the 9 traditions, so they fall back to
 *  a bare capitalized content form (the "single" place-pattern behavior). */
export function buildTraditionPlace(
  rng: () => number, culture: Culture, tradition: NamingTradition, placeType: PlaceType,
): TraditionBuild {
  const content = policyPool(tradition.contentPolicy);
  const genericsKey = placeType === "feature" || placeType === "settlement" ? placeType : null;
  const gens = genericsKey ? tradition.toponymicGenerics?.[genericsKey] : undefined;
  if (gens && gens.length > 0) {
    const g = pick(rng, gens);
    const baseConcept = pickFrom(rng, content);
    const baseForm = formOf(culture, baseConcept);
    const name = applyGeneric(baseForm, g);
    const parts: { slot: Slot; element: string }[] = g.position === "suffix"
      ? [{ slot: "start", element: baseForm }, { slot: "end", element: "-" + g.form }]
      : [{ slot: "start", element: g.form }, { slot: "end", element: "-" + baseForm }];
    return { name, headWord: name, parts, gloss: `${baseConcept} + '${g.form}' (${g.meaning})` };
  }
  const baseConcept = pickFrom(rng, content);
  const baseForm = formOf(culture, baseConcept);
  const name = cap(baseForm);
  return { name, headWord: name, parts: [{ slot: "start", element: baseForm }], gloss: baseConcept };
}

/** Standalone house names — same branching as buildSurname's house-fallback. */
export function buildTraditionHouse(rng: () => number, culture: Culture, tradition: NamingTradition): TraditionBuild {
  const content = policyPool(tradition.contentPolicy);
  const housePatterns = tradition.patterns.house.length ? tradition.patterns.house : [{ type: "founder-line", weight: 1 }];
  const type = housePatterns[0].type;
  const hpart = tradition.particles?.house ?? {};
  const h = buildHouseWord(rng, culture, content, type, hpart);
  return { name: h.text, headWord: h.headWord, parts: h.parts, gloss: type };
}

/** Every concept a tradition's patterns could reference, pre-minted in one batch so
 *  formOf's lookups always hit a real, persisted Root (see ensureConceptsMinted). */
export function traditionConceptUniverse(tradition: NamingTradition): Set<string> {
  const out = policyPool(tradition.contentPolicy);
  for (const g of Object.values(tradition.genders)) {
    if (g?.themes?.length) for (const c of resolveTokens(g.themes)) out.add(c);
  }
  for (const c of resolveTokens(["sacred", "celestial"])) out.add(c);
  for (const c of resolveTokens(["light", "beast", "virtue", "strength"])) out.add(c);
  return out;
}

/** Retry-until-gate-passes wrapper, mirroring generateBatch's loop exactly. Gates only the
 *  built head-word (scope decision 1); a plain exact-duplicate check on the full rendered
 *  name still applies so identical full names don't repeat within one batch. */
export function generateTraditionBatch(
  culture: Culture, tradition: NamingTradition, category: Category, count: number,
  gender: "masculine" | "feminine" | "neutral" = "neutral",
  placeType: PlaceType = "settlement",
  rng: () => number = rngFrom(`${culture.seed}::tradition-batch::${Date.now()}::${Math.random()}`),
): GeneratedName[] {
  ensureConceptsMinted(culture, traditionConceptUniverse(tradition));
  const out: GeneratedName[] = [];
  const session = new Set<string>();
  let attempts = 0;
  while (out.length < count && attempts++ < count * 40) {
    const built = category === "personal" ? buildTraditionPersonal(rng, culture, tradition, gender)
      : category === "place" ? buildTraditionPlace(rng, culture, tradition, placeType)
      : buildTraditionHouse(rng, culture, tradition);
    if (session.has(built.name.toLowerCase())) continue;
    const gate = gateName(built.headWord, culture, built.parts, session);
    if (!gate.pass) continue;
    session.add(built.name.toLowerCase());
    out.push({
      name: built.name,
      pronunciation: pronounce(built.headWord, culture.stress),
      parts: built.parts,
      category,
      gloss: built.gloss,
    });
  }
  return out;
}

// ---------------------------------------------------------------- generation

function assemble(
  rng: () => number,
  culture: Culture,
  category: Category,
  opts: { ends?: string[]; lengthLean?: number } = {},
): { name: string; parts: { slot: Slot; element: string }[] } {
  const { start, middle } = culture.elements;
  const endPool = opts.ends?.length ? opts.ends : culture.elements.end;
  const parts: { slot: Slot; element: string }[] = [];
  const s = pick(rng, start);
  parts.push({ slot: "start", element: s });
  let body = s;
  let middleChance = culture.middleChance;
  if (opts.lengthLean) middleChance = Math.max(0, Math.min(1, middleChance + opts.lengthLean * 0.25));
  const middles = category === "house" || category === "title" ? (rng() < 0.5 ? 2 : 1)
    : category === "place" ? 1
    : rng() < middleChance ? 1 : 0;
  for (let i = 0; i < middles; i++) {
    const m = pick(rng, middle);
    parts.push({ slot: "middle", element: m });
    body += m;
  }
  const e = pick(rng, endPool);
  parts.push({ slot: "end", element: e });
  body += e.replace(/^-/, "");
  const name = body[0].toUpperCase() + body.slice(1).toLowerCase();
  return { name, parts };
}

function weightedRoot(rng: () => number, roots: Root[], exclude: Root[] = []): Root {
  let pool = roots.filter(r => !exclude.some(x => x.meaning === r.meaning));
  if (pool.length === 0) pool = roots.slice();
  const short = pool.filter(r => syllabify(r.form).length <= 2);
  if (short.length >= 6) pool = short; // compounds want short roots
  const total = pool.reduce((t, r) => t + r.weight, 0);
  let x = rng() * total;
  for (const r of pool) { x -= r.weight; if (x <= 0) return r; }
  return pool[pool.length - 1];
}

/** Repair the seam between two forms per joinery (vowel link / consonant buffer). */
function joinForms(rng: () => number, left: string, right: string): string {
  let a = left, b = right;
  const aEndsVowel = isVowel(a[a.length - 1], 1);
  const bStartsVowel = isVowel(b[0], 0);
  if (aEndsVowel && bStartsVowel) b = pick(rng, ["n", "r", "l"]) + b;
  if (!aEndsVowel && !bStartsVowel && !SONORANTS.has(a[a.length - 1])) a = a + pick(rng, ["a", "o", "e"]);
  return a + b;
}

function pickRootCount(rng: () => number, register: Register): number {
  const r = rng();
  if (register === "modern") return r < 0.7 ? 1 : 2;
  if (register === "ancient") return r < 0.25 ? 1 : r < 0.9 ? 2 : 3;
  return r < 0.45 ? 1 : 2;
}

/** Soft category bias when no class rootPolicy is set — places/houses/titles lean meaningful. */
function categoryRootBias(category: Category): NonNullable<NameClass["rootPolicy"]> | undefined {
  if (category === "place") return { mode: "favour", include: ["place", "water", "earth", "forest", "river", "mountain", "sea", "stone"] };
  if (category === "house") return { mode: "favour", include: ["kin", "rank", "virtue", "home", "hearth"] };
  if (category === "title") return { mode: "favour", include: ["rank", "virtue", "war", "strength"] };
  return undefined;
}

export interface AssembleMeaningOpts {
  roots?: Root[];
  ends?: string[];           // class or base endings; always applied as Gap C gender/class marker
  lengthLean?: number;
}

/**
 * Meaning-bearing assembly: 1–2 roots (rarely 3 for ancient), then a class/base ending.
 * Gloss covers roots only — the ending is a grammatical marker, not part of the etymology.
 */
export function assembleMeaning(
  rng: () => number,
  culture: Culture,
  opts: AssembleMeaningOpts = {},
): {
  name: string;
  gloss: string;
  parts: { slot: Slot; element: string }[];
  roots: { form: string; meaning: string }[];
} {
  const pool = opts.roots?.length ? opts.roots : culture.roots;
  const n = Math.min(pickRootCount(rng, culture.register), Math.max(1, pool.length));
  const picked: Root[] = [];
  for (let i = 0; i < n; i++) {
    const r = weightedRoot(rng, pool, picked);
    picked.push(r);
  }

  // Dithematic clipping: when two or more roots combine, each contributes a clipped stem
  // (its leading syllables), not its whole form — the way real compound names work
  // (Thor+bjorn -> Thorbjorn). Single-root names keep their full form. The gloss still
  // lists every root's meaning, and `roots` keeps the unclipped forms as etymology of record.
  const compound = picked.length >= 2;
  const clipStem = (form: string, maxSyl: number): string => {
    const syls = syllabify(form.toLowerCase());
    return syls.slice(0, maxSyl).join("") || form.toLowerCase();
  };
  const headStem = compound ? clipStem(picked[0].form, 2) : picked[0].form.toLowerCase();
  let body = headStem;
  const parts: { slot: Slot; element: string }[] = [
    { slot: "start", element: compound ? cap(headStem) : picked[0].form },
  ];
  for (let i = 1; i < picked.length; i++) {
    const isLast = i === picked.length - 1;
    // Non-head roots clip to one syllable: head (up to 2) + stem + ending keeps a two-root
    // name at about four syllables. (The Aug 2026 draft let the final root keep two, which
    // measured out at 5-6 syllable names once the gate stopped rejecting them.)
    let stem = clipStem(picked[i].form, 1);
    // Haplology at the seam: if the body already ends with what the stem opens with,
    // collapse the overlap (Engla+land -> England, not Englaland).
    for (let k = Math.min(3, stem.length - 1); k >= 2; k--) {
      if (body.slice(-k) === stem.slice(0, k)) { stem = stem.slice(k); break; }
    }
    if (!stem) stem = clipStem(picked[i].form, 1);
    body = joinForms(rng, body, stem);
    parts.push({ slot: isLast && !opts.ends?.length ? "end" : "middle", element: stem });
  }

  const endPool = opts.ends?.length ? opts.ends : culture.elements.end;
  const endEl = pick(rng, endPool);
  let endCore = endEl.replace(/^-/, "").toLowerCase();
  // Seam between last root and class/base ending
  const bodyEndsVowel = isVowel(body[body.length - 1], 1);
  const endStartsVowel = isVowel(endCore[0], 0);
  if (bodyEndsVowel && endStartsVowel) {
    endCore = endCore.replace(/^[aeiouy]+/, "") || endCore;
    if (isVowel(endCore[0], 0)) endCore = pick(rng, ["n", "r", "l"]) + endCore;
  } else if (!bodyEndsVowel && !endStartsVowel && !SONORANTS.has(body[body.length - 1])) {
    body = body + pick(rng, ["a", "o", "e"]);
  }
  // lengthLean: occasionally tuck a middle before the ending
  if (opts.lengthLean && opts.lengthLean > 0 && rng() < opts.lengthLean * 0.4 && culture.elements.middle.length) {
    const m = pick(rng, culture.elements.middle).toLowerCase();
    body = joinForms(rng, body, m);
    parts.push({ slot: "middle", element: m });
  }
  body = body + endCore;
  parts.push({ slot: "end", element: endEl.startsWith("-") ? endEl : `-${endCore}` });

  const name = body[0].toUpperCase() + body.slice(1);
  const gloss = picked.map(r => r.meaning).join(" + ");
  return {
    name,
    gloss,
    parts,
    roots: picked.map(r => ({ form: r.form, meaning: r.meaning })),
  };
}

/**
 * Generate a batch. mode optional — falls back to culture.defaultGeneration (mixed).
 * Optional className (personal) swaps endings, applies root policy, and may override mode.
 * 5th arg may be className or a seeded rng (legacy).
 */
export function generateBatch(
  culture: Culture,
  category: Category,
  count: number,
  mode?: GenerationMode | null,
  classNameOrRng?: string | null | (() => number),
  rngArg?: () => number,
): GeneratedName[] {
  let className: string | undefined;
  let rng: () => number;
  if (typeof classNameOrRng === "function") {
    rng = classNameOrRng;
  } else {
    className = classNameOrRng ?? undefined;
    rng = rngArg ?? rngFrom(`${culture.seed}::batch::${Date.now()}::${Math.random()}`);
  }

  const cls = category === "personal" && className
    ? culture.classes?.find(c => c.id === className)
    : undefined;
  const ends = cls ? resolveClassEndings(culture, cls) : culture.elements.end;

  // Mode resolution: class generation > explicit mode > culture default > mixed
  let modePref: GenerationMode =
    cls?.generation ?? mode ?? culture.defaultGeneration ?? "mixed";

  let rootPool = culture.roots;
  if (cls?.rootPolicy) {
    rootPool = resolveRootPool(culture, cls.rootPolicy).roots;
  } else {
    const bias = categoryRootBias(category);
    if (bias) rootPool = resolveRootPool(culture, bias).roots;
  }

  const out: GeneratedName[] = [];
  const session = new Set<string>();
  let attempts = 0;
  while (out.length < count && attempts++ < count * 40) {
    let nameMode: "sound" | "meaning" =
      modePref === "mixed" ? (rng() < 0.7 ? "meaning" : "sound")
      : modePref === "meaning" ? "meaning"
      : "sound";
    const useMeaning = nameMode === "meaning" && rootPool.length >= 1;
    if (useMeaning) {
      const built = assembleMeaning(rng, culture, {
        roots: rootPool,
        ends,
        lengthLean: cls?.lengthLean,
      });
      const gate = gateName(built.name, culture, built.parts, session, { rootCount: built.roots.length });
      if (!gate.pass) continue;
      session.add(built.name.toLowerCase());
      out.push({
        name: built.name,
        pronunciation: pronounce(built.name, culture.stress),
        parts: built.parts,
        category,
        gloss: built.gloss,
        roots: built.roots,
        className: cls?.id,
      });
    } else {
      const built = assemble(rng, culture, category, { ends, lengthLean: cls?.lengthLean });
      const gate = gateName(built.name, culture, built.parts, session);
      if (!gate.pass) continue;
      session.add(built.name.toLowerCase());
      out.push({
        name: built.name,
        pronunciation: pronounce(built.name, culture.stress),
        parts: built.parts,
        category,
        className: cls?.id,
      });
    }
  }
  return out;
}

// ---------------------------------------------------------------- pin-and-regenerate (removed — taste learning dropped)

// ---------------------------------------------------------------- reverse-seeding from pasted names

function segmentPastedName(raw: string): { start: string; middles: string[]; end: string } | null {
  const w = raw.trim().toLowerCase().replace(/[^a-z]/g, "");
  if (w.length < 3) return null;
  const sylls = syllabify(w);
  if (sylls.length === 1) {
    // single syllable: split at the vowel group
    const m = w.match(/^([^aeiou]*[aeiouy]+)(.*)$/);
    if (!m || !m[2]) return null;
    return { start: cap(m[1]), middles: [], end: "-" + m[2].replace(/^([aeiouy])/, "n$1") };
  }
  let start = sylls[0];
  // starts end in a vowel or sonorant; trim other codas into the next chunk
  while (start.length > 1 && !isVowel(start[start.length - 1], 1) && !SONORANTS.has(start[start.length - 1])) {
    start = start.slice(0, -1);
  }
  let rest = w.slice(start.length);
  let end = sylls[sylls.length - 1];
  if (isVowel(end[0], 0)) {
    // ends begin with a consonant: steal the preceding one
    const prev = rest.slice(0, rest.length - end.length);
    if (prev.length > 0) end = prev[prev.length - 1] + end;
  }
  const middleRaw = rest.slice(0, Math.max(0, rest.length - end.length));
  const middles: string[] = [];
  if (middleRaw.length >= 2 && !isVowel(middleRaw[0], 0)) middles.push(middleRaw);
  return { start: cap(start), middles, end: "-" + end };
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function bigrams(s: string): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i < s.length - 1; i++) out.add(s.slice(i, i + 2));
  return out;
}

/** Score each mood pack by character-bigram overlap with the pasted names; best mood wins. */
export function detectMood(names: string[]): Mood {
  const userGrams = bigrams(names.join("").toLowerCase());
  let best: Mood = "soft", bestScore = -1;
  for (const mood of Object.keys(PHONETIC_PACKS) as Mood[]) {
    const p = PHONETIC_PACKS[mood];
    const packGrams = bigrams([...p.start, ...p.middle, ...p.end].join("").toLowerCase().replace(/-/g, ""));
    let overlap = 0;
    for (const g of userGrams) if (packGrams.has(g)) overlap++;
    const score = overlap / Math.max(1, userGrams.size);
    if (score > bestScore) { bestScore = score; best = mood; }
  }
  return best;
}

/** Reverse-seed: segment the user's names against the joinery model, weight their
 *  elements heavily (x3), backfill sparsely from the mood pack, and keep the endings
 *  subset tight around theirs. Third arg is packs[] (legacy) or SeedTraits overrides
 *  (mood defaults to auto-detect from the paste when omitted). */
export function reverseSeedCulture(
  cultureName: string,
  pastedNames: string[],
  packsOrTraits: string[] | Partial<SeedTraits> = [],
): Culture {
  const traits: Partial<SeedTraits> = Array.isArray(packsOrTraits)
    ? { packs: packsOrTraits }
    : packsOrTraits;
  const cleaned = pastedNames.map(n => n.trim()).filter(n => n.length >= 3);
  const mood = traits.mood ?? detectMood(cleaned);
  const segments = cleaned.map(segmentPastedName).filter((s): s is NonNullable<typeof s> => s !== null);

  const seed = `${cultureName}::from::${cleaned.join("+").toLowerCase()}`;
  const rng = rngFrom(seed + "::backfill");
  const pack = PHONETIC_PACKS[mood];

  const starts: string[] = [], middles: string[] = [], ends: string[] = [];
  for (const seg of segments) {
    for (let k = 0; k < 3; k++) {           // their material dominates: x3 multiplicity
      starts.push(seg.start);
      for (const m of seg.middles) middles.push(m);
      ends.push(seg.end);
    }
  }
  for (const el of sample(rng, pack.start, 6)) if (!starts.some(s => s.toLowerCase() === el.toLowerCase())) starts.push(el);
  for (const el of sample(rng, pack.middle, 5)) if (!middles.some(m => m.toLowerCase() === el.toLowerCase())) middles.push(el);
  for (const el of sample(rng, pack.end, Math.max(2, 4 - new Set(ends).size))) if (!ends.some(e => e.toLowerCase() === el.toLowerCase())) ends.push(el);
  if (middles.length === 0) middles.push(...sample(rng, pack.middle, 5));

  const syllCounts = cleaned.map(n => syllabify(n).length);
  const lo = Math.max(2, Math.min(...syllCounts) - 0);
  const hi = Math.min(5, Math.max(...syllCounts) + 1);
  const register = traits.register ?? "balanced";
  const syllableRange: [number, number] =
    register === "ancient" ? [3, 5] : register === "modern" ? [2, 3] : [lo, Math.max(lo, hi)];
  const env = !traits.environment || traits.environment === "none" ? "—" : traits.environment;

  const culture: Culture = {
    id: seed,
    name: cultureName,
    seed,
    mood,
    register,
    familiarity: traits.familiarity ?? "familiar",
    environment: env,
    elements: { start: starts, middle: middles, end: ends },
    middleChance: syllCounts.some(c => c >= 3) ? 0.5 : 0.3,
    syllableRange,
    stress: mood === "grand" || register === "ancient" ? "penult" : "initial",
    roots: [],
    appliedPacks: [],
    registry: cleaned.map(n => n.toLowerCase()),   // their names are already taken
    fromNames: cleaned,
    summary: "",
    defaultGeneration: "mixed",
  };
  if (traits.traditionId && NAMING_TRADITIONS[traits.traditionId]) culture.traditionId = traits.traditionId;
  const semanticPacks = new Set(traits.packs ?? []);
  const envPack = ENV_DEFAULT_PACK[env];
  if (envPack) semanticPacks.add(envPack);
  applySemanticPacks(culture, [...semanticPacks]);
  seedGenderClasses(culture);
  refreshSamples(culture);
  culture.summary = oneBreath(culture);
  return culture;
}

/** True when a token is Latin letters only (apostrophes/hyphens allowed as separators). */
export function isRomanisedName(raw: string): boolean {
  const letters = raw.trim().replace(/[\s\-'.]/g, "");
  return letters.length >= 3 && /^[A-Za-z]+$/.test(letters);
}

/**
 * Pull candidate names from a paste: comma/newline lists, or free prose (romanised words ≥3).
 * Non-Latin script tokens are reported as rejected — they cannot bend the phonology.
 */
export function parseImportInput(raw: string): { candidates: string[]; rejected: string[] } {
  const rejected: string[] = [];
  const seen = new Set<string>();
  const candidates: string[] = [];
  const STOP = new Set([
    "the", "and", "or", "of", "a", "an", "to", "in", "on", "by", "for", "was", "were",
    "are", "is", "be", "called", "named", "with", "from", "that", "this", "their", "his",
    "her", "she", "he", "they", "who", "whom", "which", "into", "onto", "over", "under",
  ]);

  const push = (token: string) => {
    const t = token.trim();
    if (!t) return;
    const key = t.toLowerCase();
    if (seen.has(key)) return;
    if (!isRomanisedName(t)) {
      if (/[^\p{ASCII}]/u.test(t) || t.replace(/[^A-Za-z]/g, "").length >= 3) {
        seen.add(key);
        rejected.push(t);
      }
      return;
    }
    seen.add(key);
    candidates.push(t);
  };

  // Prefer explicit list separators when present; otherwise scrape names from prose.
  if (/[,;\n|/]/.test(raw)) {
    for (const part of raw.split(/[,;\n|/]+/)) push(part);
  } else {
    // Capitalized tokens look like proper names (Elowen, Maeriel); skip English stopwords.
    const caps = raw.match(/\b[A-Z][A-Za-z'-]{2,}\b/g) ?? [];
    const nameLike = caps.filter(w => !STOP.has(w.toLowerCase()));
    if (nameLike.length >= 1) {
      for (const w of nameLike) push(w);
    } else {
      const words = raw.match(/[A-Za-z][A-Za-z'-]{2,}/g) ?? [];
      for (const w of words) {
        if (!STOP.has(w.toLowerCase())) push(w);
      }
      if (candidates.length === 0 && raw.trim()) push(raw.trim());
    }
    const nonLatin = raw.match(/[^\s,;|/]+/g) ?? [];
    for (const tok of nonLatin) {
      if (/[^\p{ASCII}]/u.test(tok)) push(tok);
    }
  }

  return { candidates, rejected };
}

export interface ImportResult {
  accepted: string[];
  rejected: string[];
  segmented: number;
  added: { start: string[]; middle: string[]; end: string[] };
}

/**
 * Bend an existing culture's sounds with pasted romanised names (QoL Import).
 * Reuses reverse-seed segmentation + reinforce-style multiplicity; does not remint roots.
 * Material change → refreshSamples.
 */
export function importNames(culture: Culture, raw: string): ImportResult {
  const { candidates, rejected } = parseImportInput(raw);
  const added = { start: [] as string[], middle: [] as string[], end: [] as string[] };
  const accepted: string[] = [];
  let segmented = 0;

  const capCount = (list: string[], el: string) =>
    list.filter(x => x.toLowerCase() === el.toLowerCase()).length;
  const pushCapped = (list: string[], el: string, times = 3) => {
    for (let i = 0; i < times; i++) {
      if (capCount(list, el) < 4) list.push(el);
    }
  };

  for (const name of candidates) {
    const seg = segmentPastedName(name);
    accepted.push(name);
    const key = name.toLowerCase();
    if (!culture.registry.includes(key)) culture.registry.push(key);
    if (!culture.importedNames) culture.importedNames = [];
    if (!culture.importedNames.some(n => n.toLowerCase() === key)) culture.importedNames.push(name);

    if (!seg) continue;
    segmented++;
    pushCapped(culture.elements.start, seg.start);
    pushCapped(added.start, seg.start, 1);
    for (const m of seg.middles) {
      pushCapped(culture.elements.middle, m);
      pushCapped(added.middle, m, 1);
    }
    pushCapped(culture.elements.end, seg.end);
    pushCapped(added.end, seg.end, 1);
  }

  // Tighten endings around imported material when we got usable segments (same spirit as reinforce).
  const importedEnds = [...new Set(added.end)];
  if (importedEnds.length > 0) {
    const counts = new Map<string, number>();
    for (const e of culture.elements.end) counts.set(e, (counts.get(e) ?? 0) + 1);
    const rest = [...counts.keys()]
      .filter(e => !importedEnds.some(s => s.toLowerCase() === e.toLowerCase()))
      .sort((x, y) => (counts.get(y) ?? 0) - (counts.get(x) ?? 0));
    const keep = [...importedEnds, ...rest].slice(0, 6);
    culture.elements.end = culture.elements.end.filter(e =>
      keep.some(k => k.toLowerCase() === e.toLowerCase()),
    );
    for (const s of importedEnds) {
      if (capCount(culture.elements.end, s) < 2) culture.elements.end.push(s);
      if (capCount(culture.elements.end, s) < 2) culture.elements.end.push(s);
    }
  }

  // Mild syllable-range nudge toward the import batch without collapsing the culture.
  if (accepted.length >= 2) {
    const sylls = accepted.map(n => syllabify(n.replace(/[^a-zA-Z]/g, "")).length).filter(n => n > 0);
    if (sylls.length) {
      const lo = Math.min(...sylls);
      const hi = Math.max(...sylls);
      culture.syllableRange = [
        Math.min(culture.syllableRange[0], Math.max(2, lo)),
        Math.max(culture.syllableRange[1], Math.min(5, hi)),
      ];
    }
  }

  culture.summary = oneBreath(culture);
  refreshSamples(culture);

  return { accepted, rejected, segmented, added };
}

const MOOD_ADJ: Record<Mood, string> = {
  harsh: "clipped and forceful", soft: "smooth and flowing", bright: "sharp and keen",
  grand: "weighty and old", exotic: "foreign but readable",
};

function topConsonants(culture: Culture, n = 3): string[] {
  const counts = new Map<string, number>();
  const all = [...culture.elements.start, ...culture.elements.middle, ...culture.elements.end].join("").toLowerCase();
  for (const ch of all) if (!VOWELS.has(ch) && ch !== "-" && ch !== "y") counts.set(ch, (counts.get(ch) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(e => e[0]);
}

function topEndings(culture: Culture, n = 2): string[] {
  const counts = new Map<string, number>();
  for (const e of culture.elements.end) {
    const k = e.toLowerCase();
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(e => e[0]);
}

/** Step 2's "explain the culture's names in one breath" — as an output, not a test. */
export function oneBreath(culture: Culture): string {
  const [lo, hi] = culture.syllableRange;
  const avg = (lo + hi) / 2;
  const lengthAdj = avg <= 2.5 ? "short" : avg <= 3.5 ? "measured" : "long and ceremonial";
  const cons = topConsonants(culture);
  const consStr = cons.length >= 2 ? `${cons.slice(0, -1).join(", ")} and ${cons[cons.length - 1]}` : cons.join("");
  const endsStr = topEndings(culture).join(" or ");
  return `${culture.name} names are ${lengthAdj}, ${MOOD_ADJ[culture.mood]}, favour ${consStr}, and usually end in ${endsStr}.`;
}

export interface CultureCard {
  summary: string;
  samples: GeneratedName[];    // 2 personal, 1 house, 1 place
  packs: string[];
  glossaryPreview: { form: string; meaning: string; weight: string }[];
}

export function makeCultureCard(culture: Culture, shuffle = 0): CultureCard {
  const rng = rngFrom(`${culture.seed}::card::${shuffle}`);
  // Culture default (mixed) — specimens show meanings by default
  const samples = [
    ...generateBatch(culture, "personal", 2, undefined, rng),
    ...generateBatch(culture, "house", 1, undefined, rng),
    ...generateBatch(culture, "place", 1, undefined, rng),
  ];
  const glossaryPreview = culture.roots
    .filter(r => r.weight >= 2).slice(0, 6)
    .concat(culture.roots.slice(0, 6)).slice(0, 6)
    .map(r => ({ form: r.form, meaning: r.meaning, weight: weightLabel(r.weight) }));
  return { summary: culture.summary || oneBreath(culture), samples, packs: culture.appliedPacks, glossaryPreview };
}

/** Resample the frozen subsets under a fresh sub-seed — "reshuffle the sounds". */
export function reshuffleElements(culture: Culture, salt: string): void {
  const rng = rngFrom(`${culture.seed}::reshuffle::${salt}`);
  culture.elements = culture.familiarity === "alien"
    ? buildProceduralElements(rng, culture.mood)
    : samplePackElements(rng, culture.mood);
  // re-mint is NOT allowed for existing roots (stability promise) — only elements move
  culture.summary = oneBreath(culture);
  refreshSamples(culture);
}

// ---------------------------------------------------------------- language families & drift

/** How much of the next wave of a pack a derivation goes through. A rule that is reached
 *  applies to every eligible word; intensity never means a per-word chance. */
export const DRIFT_PRESETS: Record<DriftLevel, number> = {
  dialect: 0.35,
  sister: 0.65,
  distant: 1,
};

const wavesOf = (amount: DriftAmount): number => typeof amount === "number" ? Math.max(0, amount) : DRIFT_PRESETS[amount];
const levelOf = (amount: DriftAmount): DriftLevel =>
  typeof amount !== "number" ? amount : amount <= 0.5 ? "dialect" : amount < 1 ? "sister" : "distant";

/** A wave that would touch less of the vocabulary than this runs on into the next one. */
const MIN_WAVE_SHARE = 0.15;

/** Share of the words a derivation would have changed that keep their old form instead,
 *  flagged as `Root.irregular` (the "ox/oxen" effect). */
export const IRREGULAR_RATE = 0.03;

// ---- the rule language. Mirrored by tools/drift_validator.py; change both together.

// T, D, F and Z line up by position, so "T > D" turns p into b, t into d, k and c into g.
const SOUND_CLASSES: Record<string, string[]> = {
  V: ["a", "e", "i", "o", "u"],
  T: ["p", "t", "k", "c"], D: ["b", "d", "g", "g"],
  F: ["f", "th", "h", "h"], Z: ["v", "dh", "gh", "gh"],
  N: ["m", "n"], R: ["l", "r"],
};

/** Split into sounds: a digraph is one sound, so a rule for t never touches th. */
const toSounds = (s: string): string[] => s.match(/[tdgkpscw]h|qu|C\+|[^]/g) ?? [];
const isVowelSound = (s: string | undefined): boolean => s !== undefined && VOWELS.has(s);
const isConsonantSound = (s: string | undefined): boolean => s !== undefined && !VOWELS.has(s) && s !== "y";

function soundMatches(token: string, sound: string | undefined): boolean {
  if (sound === undefined) return false;
  if (token === "C" || token === "C+") return isConsonantSound(sound);
  return SOUND_CLASSES[token]?.includes(sound) ?? token === sound;
}

/** Does `pattern` match `sounds` from index `at`, stepping by `dir`? */
function contextMatches(pattern: string, sounds: string[], at: number, dir: 1 | -1): boolean {
  const tokens = toSounds(pattern);
  if (dir < 0) tokens.reverse();
  let i = at;
  for (const tok of tokens) {
    if (!soundMatches(tok, sounds[i])) return false;
    i += dir;
    if (tok === "C+") while (isConsonantSound(sounds[i])) i += dir;
  }
  return true;
}

function rewriteSounds(rule: SoundChange, fromTokens: string[], matched: string[]): string[] {
  const classes = fromTokens.map((t, k) => ({ t, s: matched[k] })).filter(x => x.t === "C" || x.t in SOUND_CLASSES);
  let nth = 0;
  return toSounds(rule.to).map(tok => {
    if (/[1-9]/.test(tok)) return matched[Number(tok) - 1];
    if (tok !== "C" && !(tok in SOUND_CLASSES)) return tok;
    const src = classes[nth++];
    return tok === src.t ? src.s : SOUND_CLASSES[tok][SOUND_CLASSES[src.t].indexOf(src.s)];
  });
}

/** Where a form sits in a word. Name elements are fragments: a start element is not
 *  word-final and an ending is not word-initial, so edge rules must not fire there. */
interface WordEdges { initial: boolean; final: boolean; }
const WHOLE_WORD: WordEdges = { initial: true, final: true };
const SLOT_EDGES: Record<Slot, WordEdges> = {
  start: { initial: true, final: false },
  middle: { initial: false, final: false },
  end: { initial: false, final: true },
};

type Stress = Culture["stress"];

/** Which sounds sit outside the stressed syllable. A sound belongs to the last vowel group
 *  at or before it. For a fragment whose place in the word is unknown, everything that might
 *  be stressed is treated as stressed. */
function unstressedSounds(sounds: string[], edges: WordEdges, stress: Stress): boolean[] {
  let group = -1, inVowel = false;
  const groups = sounds.map((s, i) => {
    const v = isVowelSound(s) || (s === "y" && i > 0);
    if (v && !inVowel) group++;
    inVowel = v;
    return Math.max(0, group);
  });
  if (stress === "initial") return groups.map(g => !edges.initial || g > 0);
  const last = Math.max(0, group);
  if (!edges.final) return groups.map(() => false);
  return groups.map(g => (last > 0 || !edges.initial) && g !== last - 1);
}

/** Apply one SoundChange to every eligible position of a lowercased word, left to right.
 *  The left context is the word as already changed, so two neighbouring vowels cannot both
 *  drop; the right context is the word as it stood. */
function applyOneRule(word: string, rule: SoundChange, edges: WordEdges, stress: Stress): string {
  const sounds = toSounds(word), from = toSounds(rule.from), out: string[] = [];
  const weak = rule.when === "unstressed" ? unstressedSounds(sounds, edges, stress) : [];
  const eligible = (i: number): boolean => {
    const next = i + from.length, left = out[out.length - 1], right = sounds[next];
    if (rule.before && !contextMatches(rule.before, sounds, next, 1)) return false;
    if (rule.after && !contextMatches(rule.after, out, out.length - 1, -1)) return false;
    switch (rule.when) {
      case "always": return true;
      case "intervocalic": return isVowelSound(left) && isVowelSound(right);
      case "initial": return edges.initial && i === 0;
      case "final": return edges.final && next === sounds.length;
      case "after_vowel": return isVowelSound(left);
      case "before_vowel": return isVowelSound(right);
      case "after_consonant": return isConsonantSound(left);
      case "before_consonant": return isConsonantSound(right);
      case "unstressed": return weak[i];
    }
  };
  for (let i = 0; i < sounds.length;) {
    if (from.every((t, k) => soundMatches(t, sounds[i + k])) && eligible(i)) {
      out.push(...rewriteSounds(rule, from, sounds.slice(i, i + from.length)));
      i += from.length;
    } else out.push(sounds[i++]);
  }
  return out.join("");
}

/** Phonotactic repair, run after each rule that changed a word. It depends only on the form,
 *  so it is as regular as the rules themselves. Mirrors _repair in tools/drift_validator.py. */
function repairWord(word: string, edges: WordEdges): string {
  let w = word
    .replace(/([bcdfghjklmnpqrstvwxz])\1{2,}/g, "$1$1") // no triple consonants
    .replace(/([cdgkpst])hh+/g, "$1h")                  // t>th beside an h: thh -> th
    .replace(/hh+/g, "h")
    .replace(/fh/g, "f")                                // p>f inside an old ph
    .replace(/[aeiou]{3,}/g, m => m.slice(0, 2))        // no vowel pile-ups after a deletion
    .replace(/((?:[tdgkpscw]h|[^aeiouy]){2})((?:[tdgkpscw]h|[^aeiouy]){2,})/g, "$1e$2"); // no runs of four consonants
  if (edges.final) {
    // a final vowel lost after a cluster leaves an unsayable coda: katr -> kater
    w = w.replace(/([^aeiouylr])([lr])$/, "$1e$2").replace(/([^aeiouylrmn])([mn])$/, "$1e$2")
      .replace(/([^aeiouylrmnv])(v|dh|gh)$/, "$1e$2").replace(/lr$/, "ler");
  }
  return w;
}

function evolveForm(form: string, changes: SoundChange[], edges: WordEdges, stress: Stress): string {
  const dash = form.startsWith("-");
  const core = form.replace(/^-/, "");
  const hasVowel = (w: string) => /[aeiouy]/.test(w);
  let w = core.toLowerCase();
  for (const rule of changes) {
    const next = applyOneRule(w, rule, edges, stress);
    if (next === w) continue;
    // The minimal-word limit: a change never strips a word of its last vowel, and never
    // wears a whole word below three letters.
    if (next.length === 0 || (hasVowel(w) && !hasVowel(next))) continue;
    const repaired = repairWord(next, edges);
    if (edges.initial && edges.final && repaired.length < Math.min(3, w.length)) continue;
    w = repaired;
  }
  if (/^[A-Z]/.test(core)) w = cap(w);
  return dash ? "-" + w : w;
}

/** Carry any word through an ordered list of sound changes, usually a culture's frozen
 *  `soundChanges`. Pure and regular: the same form always has the same outcome. A leading
 *  "-" marks an ending, so word-initial rules skip it. Pass the language's `stress`. */
export function evolveWord(form: string, changes: SoundChange[], stress: Stress = "initial"): string {
  return evolveForm(form, changes, form.startsWith("-") ? SLOT_EDGES.end : WHOLE_WORD, stress);
}

function evolveElements(elements: ElementSet, changes: SoundChange[], stress: Stress): ElementSet {
  const run = (slot: Slot) => elements[slot].map(el => evolveForm(el, changes, SLOT_EDGES[slot], stress));
  return { start: run("start"), middle: run("middle"), end: run("end") };
}

interface Drift { changes: SoundChange[]; progress: Record<string, number>; }

const shareChanged = (before: string[], after: string[]): number =>
  before.length ? after.filter((w, i) => w !== before[i]).length / before.length : 0;

/** Decide, once per derivation, which sound changes happen. Each pack picks up where this
 *  line left off (`progress`) and goes through `waves` waves' worth of rules, cycling back to
 *  the early wave after the late one. A fraction of a wave stops at the rule that brings it
 *  to that share of the words the whole wave would have changed. */
function resolveSoundChanges(
  source: { roots: Root[]; stress: Stress; driftProgress?: Record<string, number> },
  packIds: string[], waves: number,
): Drift {
  const { stress } = source;
  let words = source.roots.map(r => r.form);
  const changes: SoundChange[] = [];
  const progress = { ...source.driftProgress };
  for (const id of packIds) {
    const pack = DRIFT_PACKS[id];
    if (!pack) continue;
    const all = pack.waves.flatMap(w => w.rules);
    const waveEnds = pack.waves.map((_, k) => pack.waves.slice(0, k + 1).reduce((n, w) => n + w.rules.length, 0));
    for (let left = waves; left > 1e-9; left -= 1) {
      const start = progress[id] ?? 0;
      const offered: SoundChange[] = [];
      const changedBy: number[] = [];
      let w = words;
      for (let k = 0; k < all.length; k++) {
        const at = (start + k) % all.length;
        // stop at the end of a wave once this step has something to show for itself
        if (k > 0 && (at === 0 || waveEnds.includes(at)) && shareChanged(words, w) >= MIN_WAVE_SHARE) break;
        const rule = all[at];
        offered.push({ ...rule });
        w = w.map(x => evolveWord(x, [rule], stress));
        changedBy.push(shareChanged(words, w));
      }
      const target = left * changedBy[changedBy.length - 1];
      const cut = left >= 1 ? offered.length
        : target > 0 ? changedBy.findIndex(c => c >= target) + 1
        : Math.ceil(left * offered.length);
      const chosen = offered.slice(0, cut);
      words = words.map(x => evolveWord(x, chosen, stress));
      changes.push(...chosen);
      progress[id] = start + cut;
    }
  }
  return { changes, progress };
}

export interface DriftForecast { packId: string; share: number; stage: DriftStage; stageDescription: string; }

/** What a pack would do to this language next: the share of its words that would change, and
 *  which wave the line has reached. */
export function forecastDrift(culture: Culture, packIds: string | string[], amount: DriftAmount): DriftForecast {
  const ids = typeof packIds === "string" ? [packIds] : packIds;
  const { changes } = resolveSoundChanges(culture, ids, wavesOf(amount));
  const forms = culture.roots.map(r => r.form);
  const waves = DRIFT_PACKS[ids[0]].waves;
  let at = (culture.driftProgress?.[ids[0]] ?? 0) % waves.reduce((n, w) => n + w.rules.length, 0);
  const wave = waves.find(w => (at -= w.rules.length) < 0)!;
  return {
    packId: ids[0], share: shareChanged(forms, forms.map(f => evolveWord(f, changes, culture.stress))),
    stage: wave.stage, stageDescription: wave.plainDescription,
  };
}

/** The descent pack to offer first: the one whose effect on this vocabulary comes closest to
 *  changing half of it, so the daughter is clearly different and clearly related. */
export function suggestDriftPack(culture: Culture, amount: DriftAmount = "sister"): string {
  const miss = (id: string) => Math.abs(forecastDrift(culture, id, amount).share - 0.5);
  return Object.keys(DRIFT_PACKS).filter(id => DRIFT_PACKS[id].appliesTo === "descent")
    .map(id => ({ id, d: miss(id) })).sort((a, b) => a.d - b.d)[0].id;
}

/** Wearing words down ages the whole language: each half syllable the average root has lost
 *  since the proto-language moves the register a step towards modern and shortens names. */
const WEAR_STEP = 0.5;
function wearDown(culture: Culture, before: Root[], priorWear: number): void {
  const mean = (roots: Root[]) => roots.reduce((n, r) => n + syllabify(r.form).length, 0) / Math.max(1, roots.length);
  const wear = priorWear + mean(before) - mean(culture.roots.slice(0, before.length));
  culture.wear = wear;
  const steps = Math.floor(Math.max(0, wear) / WEAR_STEP) - Math.floor(Math.max(0, priorWear) / WEAR_STEP);
  for (let i = 0; i < steps; i++) {
    const [lo, hi] = culture.syllableRange;
    culture.syllableRange = [Math.max(2, lo - 1), Math.max(3, hi - 1)];
    culture.register = culture.register === "ancient" ? "balanced" : "modern";
    culture.middleChance = Math.max(0.3, culture.middleChance - 0.2);
  }
}

// Gap 6 — spelling mode, consumed wherever a Root's form gets drifted. "etymological" skips
// drifting a root whose origin is machine-marked as a blend ("a+b", from mergeCultures) so
// the compound stays visibly legible; "phonetic" (default) drifts everything, letting sound
// changes erode compounds like any other form. A compound-marked root can persist across
// generations via ordinary root-copying (deriveCulture, ageCulture), not just at the merge
// that created it, so this is consumed everywhere a Root is drifted, not only in mergeCultures.
export type SpellingMode = "etymological" | "phonetic";

/** Evolve a vocabulary. Words are regular except for a small seeded share that would have
 *  changed but keep the old form; those carry `irregular`. The flag belongs to one step of
 *  the tree, so it is never inherited. `recipe` seeds the choice of exceptions. */
function evolveRoots(roots: Root[], changes: SoundChange[], stress: Stress, recipe: string, spellingMode: SpellingMode): Root[] {
  return roots.map(r => {
    const root: Root = { ...r };
    delete root.irregular;
    if (spellingMode === "etymological" && r.origin.includes("+")) return root;
    const regular = evolveWord(r.form, changes, stress);
    if (regular === r.form) return root;
    if (rngFrom(`${recipe}::irregular::${r.meaning}::${r.form}`)() < IRREGULAR_RATE) root.irregular = { expected: regular };
    else root.form = regular;
    return root;
  });
}

/** What fixes a derivation's outcome. No clock and no display name: the same parent, packs
 *  and level always give the same daughter forms. */
function recipeKey(parents: Culture[], packIds: string[], amount: DriftAmount): string {
  return `${parents.map(p => p.id).join("+")}::${packIds.join("+")}::${amount}`;
}

/** A daughter keeps her parent's name classes, custom ones included, with evolved endings. */
function evolveClasses(classes: NameClass[], changes: SoundChange[], stress: Stress): NameClass[] {
  return classes.map(c => ({
    ...c,
    ...(c.endings ? { endings: [...new Set(c.endings.map(e => evolveForm(e, changes, SLOT_EDGES.end, stress)))] } : {}),
    ...(c.rootPolicy ? { rootPolicy: {
      ...c.rootPolicy,
      include: [...c.rootPolicy.include],
      ...(c.rootPolicy.exclude ? { exclude: [...c.rootPolicy.exclude] } : {}),
    } } : {}),
  }));
}

export interface TraceStep {
  cultureId: string;
  cultureName: string;
  form: string;
  irregular?: { expected: string };
  /** Set where two parents' words fused: the other word(s) that went into this one. */
  blendedWith?: Etymon[];
}

/** A word's form at every ancestor, oldest first and ending with `root` itself. Follows the
 *  stored etyma, so it reports what each language actually has. At a blend it follows the
 *  first parent and lists the others. */
export function traceWord(root: Root, culture: Culture, allCultures: Culture[]): TraceStep[] {
  const steps: TraceStep[] = [];
  const seen = new Set<string>();
  let word: Root | undefined = root, at: Culture | undefined = culture;
  while (word && at && !seen.has(at.id)) {
    seen.add(at.id);
    const step: TraceStep = { cultureId: at.id, cultureName: at.name, form: word.form };
    if (word.irregular) step.irregular = word.irregular;
    const etyma: Etymon[] = word.etyma ?? [];
    if (etyma.length > 1) step.blendedWith = etyma.slice(1);
    steps.unshift(step);
    const up = etyma[0];
    if (!up) break;
    const meaning: string = word.meaning;
    at = allCultures.find(c => c.id === up.cultureId);
    word = at?.roots.find(r => r.meaning === meaning && r.form === up.form);
    // The ancestor was deleted or edited: the link still records the form it had.
    if (!word) steps.unshift({ cultureId: up.cultureId, cultureName: at?.name ?? "a lost ancestor", form: up.form });
  }
  return steps;
}

/** Derive a descendant Culture from a parent via sound-change drift. Vocabulary meanings
 *  are preserved (a family's relatedness is semantic, per the mint-stability promise) but
 *  forms — and the frozen element set that generates new names — evolve away from the
 *  parent's under the chosen preset, so the branch reads as related but distinct. */
export function deriveCulture(
  parent: Culture,
  name: string,
  drift: DriftAmount,
  driftPackIds: string[],
  overrides: { environment?: string; packs?: string[]; id?: string } = {},
  spellingMode: SpellingMode = "phonetic",
): Culture {
  const seed = overrides.id ?? `${name}::from::${shortHash(parent.id)}::${Date.now().toString(36)}`;

  const { changes: soundChanges, progress } = resolveSoundChanges(parent, driftPackIds, wavesOf(drift));
  const elements = evolveElements(parent.elements, soundChanges, parent.stress);
  const roots = evolveRoots(parent.roots, soundChanges, parent.stress, recipeKey([parent], driftPackIds, drift), spellingMode)
    .map((r, i) => ({ ...r, etyma: [{ cultureId: parent.id, form: parent.roots[i].form }] }));

  const culture: Culture = {
    id: seed,
    name,
    seed,
    mood: parent.mood,
    register: parent.register,
    familiarity: parent.familiarity,
    environment: overrides.environment ?? parent.environment,
    elements,
    middleChance: parent.middleChance,
    syllableRange: [...parent.syllableRange] as [number, number],
    stress: parent.stress,
    roots,
    appliedPacks: [...parent.appliedPacks],
    registry: [],
    summary: "",
    defaultGeneration: parent.defaultGeneration ?? "mixed",
    parentIds: [parent.id],
    generation: (parent.generation ?? 0) + 1,
    driftLevel: levelOf(drift),
    ...(typeof drift === "number" ? { driftWaves: drift } : {}),
    driftPackIds,
    soundChanges,
    driftProgress: progress,
    driftMode: "family",
    relation: "branch",
  };
  wearDown(culture, parent.roots, parent.wear ?? 0);
  if (parent.traditionId) culture.traditionId = parent.traditionId;

  if (overrides.packs?.length) {
    applySemanticPacks(culture, [...new Set([...culture.appliedPacks, ...overrides.packs])]);
  }
  if (parent.classes?.length) {
    culture.classes = evolveClasses(parent.classes, soundChanges, parent.stress);
    culture.gendered = parent.gendered;
  } else seedGenderClasses(culture);
  refreshSamples(culture);
  culture.summary = oneBreath(culture);
  return culture;
}

// ---- working backwards. A rule is undone by trying the forms it could have come from and
// keeping one only if the rule, run forwards, gives the later form back exactly.

/** Every concrete before-and-after a rule stands for, e.g. T > D gives p>b, t>d, k>g, c>g. */
function spellOutRule(rule: SoundChange, inventory: string[]): { from: string[]; to: string[] }[] {
  const tokens = toSounds(rule.from);
  let combos: string[][] = [[]];
  for (const t of tokens) {
    const options = t === "C" || t === "C+" ? inventory.filter(isConsonantSound) : SOUND_CLASSES[t] ?? [t];
    combos = combos.flatMap(c => [...new Set(options)].map(o => [...c, o]));
  }
  return combos.map(from => ({ from, to: rewriteSounds(rule, tokens, from) }));
}

/** How hard a form is to say. An older form may not be harder than the word it became. */
function awkwardness(form: string): number {
  const sounds = toSounds(form);
  let n = legalOnset(form) ? 0 : 1, consonants = 0, vowels = 0;
  sounds.forEach((s, i) => {
    consonants = isConsonantSound(s) ? consonants + 1 : 0;
    vowels = isVowelSound(s) ? vowels + 1 : 0;
    if (consonants > 2 || vowels > 2) n++;
    if (s === sounds[i - 1] && (isVowelSound(s) || !isVowelSound(sounds[i - 2]) || !isVowelSound(sounds[i + 1]))) n++;
    if (s.length === 2 && sounds[i - 1]?.length === 2) n++;
  });
  // a word-final cluster has to fall away from a ringing sound: -rk is fine, -kd is not
  if (consonants >= 2 && !/^[lrmns]$/.test(sounds[sounds.length - 2])) n++;
  return n;
}

type SpelledRule = { rule: SoundChange; pairs: { from: string[]; to: string[] }[]; key: string };

/** A form that a rule turns into `word`, or null if the rule could never have left `word`.
 *  A merger leaves no trace of which words had which sound, so where both are possible the
 *  older sound is given back at `rate`. */
function undoRule(word: string, { rule, pairs }: SpelledRule, edges: WordEdges, stress: Stress, rate: number, rng: () => number): string | null {
  const limit = awkwardness(word);
  const gives = (form: string) => evolveForm(form, [rule], edges, stress) === word;
  let now = toSounds(word);
  let fits = gives(word);
  for (let i = 0; i <= now.length; i++) {
    if (fits && rng() >= rate) continue;
    // Try the possible sources in random order and take the first that works.
    const sources = pairs.filter(p => p.to.every((s, k) => now[i + k] === s));
    let next: string[] | undefined;
    while (!next && sources.length) {
      const [p] = sources.splice(Math.floor(rng() * sources.length), 1);
      const older = [...now.slice(0, i), ...p.from, ...now.slice(i + p.to.length)], form = older.join("");
      if (toSounds(form).length === older.length && awkwardness(form) <= limit && gives(form) && repairWord(form, edges) === form) next = older;
    }
    if (!next) continue;
    const grew = next.length > now.length;
    now = next; fits = true;
    if (grew) break; // give back at most one lost sound per rule, or words balloon
  }
  return fits ? now.join("") : null;
}

/** Share of a language's words that may contradict its reconstructed history. They are
 *  flagged irregular, exactly as words that resisted a change going forwards are. */
const MAX_CONTRADICTED = 0.05;

export interface Reconstruction {
  changes: SoundChange[];
  /** The older form of each of the language's own words, borrowed ones left out. */
  words: { root: Root; form: string }[];
  /** Share of words that were different then. */
  share: number;
  /** Words these changes cannot account for; they become flagged irregulars. */
  misfits: number;
  /** Rules of the pack looked at, for `driftProgress`. */
  reach: number;
  undo: (form: string, slot: Slot) => string;
}

/** Work out which of `rules` this language could have been through and what its words were
 *  before them. A rule the vocabulary contradicts (k > h, when words are full of k) cannot
 *  have happened, so it is left out. */
function undoChanges(roots: Root[], stress: Stress, rules: SoundChange[], rate: number, recipe: string): Reconstruction {
  const forms = roots.map(r => r.form.toLowerCase());
  const inventory = [...new Set(forms.flatMap(toSounds))];
  const chosen: SpelledRule[] = [];
  const contradicted = new Set<number>();
  let words = forms;
  for (let k = rules.length - 1; k >= 0; k--) {
    const law: SpelledRule = { rule: rules[k], pairs: spellOutRule(rules[k], inventory), key: `${recipe}::undo::${k}` };
    const before = words;
    const undone = before.map((w, i) => undoRule(w, law, WHOLE_WORD, stress, rate, rngFrom(`${law.key}::${roots[i].meaning}::${w}`)));
    const newly = undone.flatMap((w, i) => w === null && !contradicted.has(i) ? [i] : []);
    if ((contradicted.size + newly.length) / Math.max(1, forms.length) > MAX_CONTRADICTED) continue;
    if (undone.every((w, i) => w === null || w === before[i])) continue;
    newly.forEach(i => contradicted.add(i));
    words = undone.map((w, i) => w ?? before[i]);
    chosen.unshift(law);
  }
  return {
    changes: chosen.map(c => ({ ...c.rule })),
    words: roots.map((root, i) => ({ root, form: words[i] })),
    share: shareChanged(forms, words),
    misfits: words.filter((w, i) => evolveForm(w, chosen.map(c => c.rule), WHOLE_WORD, stress) !== forms[i]).length,
    reach: rules.length,
    undo: (form, slot) => {
      const dash = form.startsWith("-") ? "-" : "", core = form.slice(dash.length);
      let w = core.toLowerCase();
      for (const law of [...chosen].reverse()) w = undoRule(w, law, SLOT_EDGES[slot], stress, rate, rngFrom(`${law.key}::${slot}::${w}`)) ?? w;
      return dash + (/^[A-Z]/.test(core) ? cap(w) : w);
    },
  };
}

/** The best history of about `drift` that one pack can give a language, worked out backwards.
 *  A share of 0 means its words rule that pack out. */
export function reconstruct(culture: Culture, packId: string, drift: DriftAmount): Reconstruction {
  const waves = wavesOf(drift), pack = DRIFT_PACKS[packId].waves;
  const rules = pack.flatMap((w, k) => w.rules.slice(0, Math.ceil(Math.min(1, Math.max(0, waves - k)) * w.rules.length)));
  const own = culture.roots.filter(r => !r.loanOrigin); // borrowed words were never in the ancestor
  const target = Math.min(0.85, 1 - 0.5 ** waves);
  return [0.15, 0.3, 0.45, 0.6]
    .map(rate => undoChanges(own, culture.stress, rules, rate, `${culture.id}::before::${packId}::${drift}`))
    .sort((a, b) => Math.abs(a.share - target) - Math.abs(b.share - target))[0];
}

/** The pack that explains a language's past best at this distance. */
export function suggestAncestorPack(culture: Culture, drift: DriftAmount): string {
  const target = Math.min(0.85, 1 - 0.5 ** wavesOf(drift));
  return Object.keys(DRIFT_PACKS).filter(id => DRIFT_PACKS[id].appliesTo === "descent")
    .map(id => ({ id, miss: Math.abs(reconstruct(culture, id, drift).share - target) }))
    .sort((x, y) => x.miss - y.miss)[0].id;
}

/** Give a language without parents an ancestor. Returns the ancestor and an updated copy of
 *  the language: its words, name elements and id stay exactly as they were, and it gains the
 *  sound changes that lead to them. */
export function deriveAncestor(
  child: Culture, name: string, drift: DriftAmount, packId: string, relation: "stage" | "branch" = "branch", id?: string,
): { ancestor: Culture; child: Culture } {
  if (child.parentIds?.length) throw new Error("deriveAncestor: this language already has a parent");
  const past = reconstruct(child, packId, drift);
  const seed = id ?? `${name}::before::${shortHash(child.id)}::${Date.now().toString(36)}`;
  const undoAll = (slot: Slot) => [...new Set(child.elements[slot].map(e => past.undo(e, slot)))];

  const ancestor: Culture = {
    id: seed, name, seed,
    mood: child.mood, register: child.register, familiarity: child.familiarity, environment: child.environment,
    elements: { start: undoAll("start"), middle: undoAll("middle"), end: undoAll("end") },
    middleChance: child.middleChance,
    syllableRange: [...child.syllableRange] as [number, number],
    stress: child.stress,
    roots: past.words.map(({ root, form }) => {
      const older: Root = { ...root, form: /^[A-Z]/.test(root.form) ? cap(form) : form };
      delete older.irregular;
      delete older.etyma;
      return older;
    }),
    appliedPacks: [...child.appliedPacks],
    registry: [],
    summary: "",
    defaultGeneration: child.defaultGeneration ?? "mixed",
    generation: 0,
    status: "dead",
    reconstructedFrom: child.id,
    ...(child.traditionId ? { traditionId: child.traditionId } : {}),
    ...(child.gendered !== undefined ? { gendered: child.gendered } : {}),
  };
  if (child.classes?.length) {
    ancestor.classes = evolveClasses(child.classes, [], child.stress)
      .map(c => c.endings ? { ...c, endings: [...new Set(c.endings.map(e => past.undo(e, "end")))] } : c);
  } else seedGenderClasses(ancestor);

  // The reverse of wearDown: the more has worn away since, the longer and older it sounds.
  const mean = (roots: Root[]) => roots.reduce((n, r) => n + syllabify(r.form).length, 0) / Math.max(1, roots.length);
  const wear = mean(ancestor.roots) - mean(past.words.map(w => w.root));
  for (let i = Math.floor(Math.max(0, wear) / WEAR_STEP); i > 0; i--) {
    ancestor.syllableRange = [ancestor.syllableRange[0], ancestor.syllableRange[1] + 1];
    ancestor.register = ancestor.register === "modern" ? "balanced" : "ancient";
  }

  const older = new Map(past.words.map((w, i) => [w.root, ancestor.roots[i].form]));
  const updated: Culture = {
    ...child,
    roots: child.roots.map(r => {
      const from = older.get(r);
      if (from === undefined) return r;
      const expected = evolveWord(from, past.changes, child.stress);
      return { ...r, etyma: [{ cultureId: seed, form: from }], ...(expected === r.form ? {} : { irregular: { expected } }) };
    }),
    parentIds: [seed], generation: 1, relation, driftMode: "family",
    driftLevel: levelOf(drift), driftPackIds: [packId], soundChanges: past.changes,
    driftProgress: { [packId]: past.reach }, wear,
    ...(typeof drift === "number" ? { driftWaves: drift } : {}),
  };
  refreshSamples(ancestor);
  ancestor.summary = oneBreath(ancestor);
  return { ancestor, child: updated };
}

/** Merge 2+ parent Cultures into a new one via language contact: phonology is pooled
 *  proportionally from every parent, shared-meaning vocabulary is blended into hybrid
 *  forms (not just inherited from one side), and a lighter drift pass runs on top to
 *  represent the variety settling after contact. */
export function mergeCultures(
  parents: Culture[],
  name: string,
  drift: DriftAmount,
  driftPackIds: string[],
  overrides: { environment?: string; packs?: string[]; id?: string } = {},
  spellingMode: SpellingMode = "phonetic",
): Culture {
  if (parents.length < 2) throw new Error("mergeCultures requires at least two parents");

  const seed = overrides.id ?? `${name}::merge::${shortHash(parents.map(p => p.id).join("+"))}::${Date.now().toString(36)}`;
  const recipe = recipeKey(parents, driftPackIds, drift);
  const rng = rngFrom(recipe + "::merge");

  const mergeSlot = (slot: Slot, targetSize: number): string[] => {
    const per = Math.max(1, Math.round(targetSize / parents.length));
    const pooled = parents.flatMap(p => sample(rng, p.elements[slot], per));
    const seen = new Set<string>();
    const out = pooled.filter(el => {
      const k = el.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    if (out.length < targetSize) {
      const rest = parents.flatMap(p => p.elements[slot]).filter(el => !seen.has(el.toLowerCase()));
      out.push(...sample(rng, rest, targetSize - out.length));
    }
    return out.slice(0, targetSize);
  };
  const elements: ElementSet = {
    start: mergeSlot("start", 10),
    middle: mergeSlot("middle", 8),
    end: mergeSlot("end", 5),
  };

  const byMeaning = new Map<string, Root[]>();
  for (const p of parents) {
    for (const r of p.roots) {
      if (!byMeaning.has(r.meaning)) byMeaning.set(r.meaning, []);
      byMeaning.get(r.meaning)!.push({ ...r, etyma: [{ cultureId: p.id, form: r.form }] });
    }
  }
  const roots: Root[] = [];
  for (const [meaning, variants] of byMeaning) {
    if (variants.length === 1) {
      roots.push({ ...variants[0] });
      continue;
    }
    const [a, b] = sample(rng, variants, 2);
    const sylA = syllabify(a.form), sylB = syllabify(b.form);
    const cutA = Math.max(1, Math.floor(sylA.length / 2));
    const cutB = Math.floor(sylB.length / 2);
    let blended = sylA.slice(0, cutA).join("") + sylB.slice(cutB).join("");
    blended = blended.replace(/[aeiou]{3,}/g, m => m.slice(0, 2));
    if (blended.length < 3) blended = a.form;
    roots.push({
      form: blended[0].toUpperCase() + blended.slice(1).toLowerCase(),
      meaning,
      origin: `${a.origin}+${b.origin}`,
      weight: Math.min(3, Math.max(a.weight, b.weight)),
      tags: [...new Set([...(a.tags ?? []), ...(b.tags ?? [])])], // ?? guards roots saved before tags existed
      etyma: [...a.etyma!, ...b.etyma!],
    });
  }

  const modeOf = <T,>(values: T[]): T => {
    const counts = new Map<string, { v: T; n: number }>();
    for (const v of values) {
      const k = String(v);
      const e = counts.get(k);
      if (e) e.n++; else counts.set(k, { v, n: 1 });
    }
    const max = Math.max(...[...counts.values()].map(e => e.n));
    const tied = [...counts.values()].filter(e => e.n === max).map(e => e.v);
    return pick(rng, tied);
  };

  const syllLo = Math.min(...parents.map(p => p.syllableRange[0]));
  const syllHi = Math.max(...parents.map(p => p.syllableRange[1]));

  const culture: Culture = {
    id: seed,
    name,
    seed,
    mood: modeOf(parents.map(p => p.mood)),
    register: modeOf(parents.map(p => p.register)),
    familiarity: modeOf(parents.map(p => p.familiarity)),
    environment: overrides.environment ?? parents[0].environment,
    elements,
    middleChance: parents.reduce((t, p) => t + p.middleChance, 0) / parents.length,
    syllableRange: [syllLo, Math.max(syllLo, syllHi)],
    stress: modeOf(parents.map(p => p.stress)),
    roots,
    appliedPacks: [...new Set(parents.flatMap(p => p.appliedPacks))],
    registry: [],
    summary: "",
    defaultGeneration: parents.find(p => p.defaultGeneration)?.defaultGeneration ?? "mixed",
    parentIds: parents.map(p => p.id),
    generation: Math.max(...parents.map(p => p.generation ?? 0)) + 1,
    driftLevel: levelOf(drift),
    ...(typeof drift === "number" ? { driftWaves: drift } : {}),
    driftPackIds,
    driftMode: "family-contact",
    relation: "merge",
  };
  const inheritedTradition = parents.find(p => p.traditionId)?.traditionId;
  if (inheritedTradition) culture.traditionId = inheritedTradition;

  // Half strength: a light settling after contact, not a full descent.
  const reached: Record<string, number> = {};
  for (const p of parents) for (const [id, n] of Object.entries(p.driftProgress ?? {})) reached[id] = Math.max(reached[id] ?? 0, n);
  const { changes: soundChanges, progress } = resolveSoundChanges({ ...culture, driftProgress: reached }, driftPackIds, wavesOf(drift) * 0.5);
  const beforeSettling = culture.roots;
  culture.soundChanges = soundChanges;
  culture.driftProgress = progress;
  culture.elements = evolveElements(culture.elements, soundChanges, culture.stress);
  culture.roots = evolveRoots(culture.roots, soundChanges, culture.stress, recipe, spellingMode);
  wearDown(culture, beforeSettling, parents.reduce((n, p) => n + (p.wear ?? 0), 0) / parents.length);

  if (overrides.packs?.length) {
    applySemanticPacks(culture, [...new Set([...culture.appliedPacks, ...overrides.packs])]);
  }
  seedGenderClasses(culture);
  refreshSamples(culture);
  culture.summary = oneBreath(culture);
  return culture;
}

/** Gap 2, Level 1 — "a single language, aged." Unlike deriveCulture/mergeCultures, this
 *  creates NO new Culture node: no id, no parentIds/generation bump, no driftMode. It is a
 *  pure, non-mutating preview that shows a culture's stably-minted roots/elements (archaic,
 *  untouched, returned by reference) alongside a worn "modern" form computed fresh each call
 *  and never written back — the stable-minting promise (a culture's roots are never
 *  re-minted) is never at risk because nothing here is persisted. Deterministic: the same
 *  culture+pack+level always reproduces the same archaic/modern pair. */
export interface AgedSnapshot {
  archaic: { elements: ElementSet; roots: Root[]; samples: GeneratedName[] };
  modern: { elements: ElementSet; roots: Root[]; samples: GeneratedName[] };
  packId: string;
  drift: DriftAmount;
}

export function ageCulture(
  culture: Culture,
  packId: string,
  drift: DriftAmount,
  category: Category = "personal",
  spellingMode: SpellingMode = "phonetic",
): AgedSnapshot {
  if (!DRIFT_PACKS[packId]) throw new Error(`ageCulture: unknown drift pack '${packId}'`);
  const { changes: soundChanges } = resolveSoundChanges(culture, [packId], wavesOf(drift));
  const modernElements = evolveElements(culture.elements, soundChanges, culture.stress);
  const modernRoots = evolveRoots(culture.roots, soundChanges, culture.stress, recipeKey([culture], [packId], drift), spellingMode);
  // Ephemeral view-only object — never assigned an id, never persisted, thrown away
  // after this call. culture.roots/elements themselves are never written to.
  const modernView: Culture = { ...culture, elements: modernElements, roots: modernRoots };

  const archaicRng = rngFrom(`${culture.seed}::age::samples::archaic::${packId}::${drift}`);
  const modernSampleRng = rngFrom(`${culture.seed}::age::samples::modern::${packId}::${drift}`);

  return {
    archaic: {
      elements: culture.elements,
      roots: culture.roots,
      samples: generateBatch(culture, category, 3, "sound", archaicRng),
    },
    modern: {
      elements: modernElements,
      roots: modernRoots,
      samples: generateBatch(modernView, category, 3, "sound", modernSampleRng),
    },
    packId,
    drift,
  };
}

/** Gap 4 — resolve which Culture a place name should actually draw its roots/elements
 *  from: walk `culture.parentIds` up to the place type's default drift depth, so a
 *  "feature" (deepest) can carry an ancestral form while a "settlement" (depth 0) always
 *  uses the culture as-is. At each hop with 2+ parents (a merge/contact-blend), follows
 *  the oldest/least-drifted one — lowest generation, tie-broken by lowest drift intensity —
 *  as the best approximation of "the most conservative surviving branch." Stops early if
 *  the lineage runs out before the depth does. */
export function resolvePlaceSourceCulture(culture: Culture, allCultures: Culture[], placeType: PlaceType): Culture {
  let current = culture;
  let hops = PLACE_TYPE_DRIFT_DEPTH[placeType];
  while (hops > 0) {
    const parents = (current.parentIds ?? [])
      .map(id => allCultures.find(c => c.id === id))
      .filter((c): c is Culture => !!c);
    if (parents.length === 0) break;
    current = parents.reduce((best, p) => {
      const bg = best.generation ?? 0, pg = p.generation ?? 0;
      if (pg !== bg) return pg < bg ? p : best;
      const bi = best.driftLevel ? DRIFT_PRESETS[best.driftLevel] : 0;
      const pi = p.driftLevel ? DRIFT_PRESETS[p.driftLevel] : 0;
      return pi < bi ? p : best;
    });
    hops--;
  }
  return current;
}

// ---------------------------------------------------------------- contact graph (Gap 3)

export type ContactType = "prestige" | "substrate" | "adstrate";
export type ContactDomain = "administration" | "religion" | "warfare" | "trade" | "place-features";

export interface ContactEdge {
  id: string;
  donorId: string;
  borrowerId: string;
  contactType: ContactType;
  strength: number;        // 0..1, share of donor vocabulary that crosses
  domains: ContactDomain[];
}

// Which concept-packs.json tags a domain draws on, for biasing which donor roots cross.
const CONTACT_DOMAIN_TAGS: Record<ContactDomain, string[]> = {
  administration: ["rank"],
  religion: ["sacred"],
  warfare: ["war", "weapon"],
  trade: ["trade", "wealth", "craft"],
  "place-features": ["place", "mountain", "river", "water", "sea", "forest", "earth", "settlement"],
};

/** A lightweight phonotactic check for a borrowed word — reuses the same LEGAL_ONSETS set
 *  the procedural element-builder uses, rather than the full gateName gate (which needs a
 *  `parts` breakdown a raw borrowed word doesn't have). Vowel-initial words pass trivially. */
function legalOnset(word: string): boolean {
  const w = word.replace(/^-/, "").toLowerCase();
  const m = w.match(/^[^aeiou]*/);
  const onset = m ? m[0] : "";
  return onset === "" || LEGAL_ONSETS.has(onset);
}

export interface ContactPreview {
  loanedRoots: Root[];
  samples: GeneratedName[];
}

/** Gap 3 — preview what a contact edge would lend the borrower: pick donor roots (biased
 *  toward the edge's domains via CONTACT_DOMAIN_TAGS, falling back to the whole donor
 *  vocabulary if too few match), reshape each via the prestige_exonym pack (the Confucius
 *  mechanic — a donor form worn to the borrower's simpler phonology), drop anything that
 *  fails the borrower's phonotactics or collides with its existing roots, and generate a
 *  few samples from an ephemeral borrower-plus-loans view. Pure and non-mutating — nothing
 *  here touches the real borrower Culture; see acceptLoanedRoots for the explicit,
 *  user-consented step that actually saves loanwords. */
export function previewContactEdge(donor: Culture, borrower: Culture, edge: ContactEdge, category: Category = "personal"): ContactPreview {
  const rng = rngFrom(`${edge.id}::contact::${donor.id}::${borrower.id}`);
  const domainTags = edge.domains.flatMap(d => CONTACT_DOMAIN_TAGS[d]);
  const matching = domainTags.length
    ? donor.roots.filter(r => (r.tags ?? []).some(t => domainTags.includes(t)))
    : [];
  const pool = matching.length >= 3 ? matching : donor.roots;
  const count = Math.max(1, Math.round(edge.strength * pool.length));
  const chosen = sample(rng, pool, Math.min(count, pool.length));

  const reshaping = DRIFT_PACKS.prestige_exonym.waves.flatMap(w => w.rules);
  const existingForms = borrower.roots.map(r => r.form.toLowerCase());
  const loanedRoots: Root[] = [];
  for (const donorRoot of chosen) {
    const reshaped = evolveWord(donorRoot.form, reshaping, borrower.stress);
    if (!legalOnset(reshaped)) continue;
    if (existingForms.some(f => levenshtein(reshaped.toLowerCase(), f) < 2)) continue;
    existingForms.push(reshaped.toLowerCase());
    loanedRoots.push({
      form: reshaped[0].toUpperCase() + reshaped.slice(1).toLowerCase(),
      meaning: donorRoot.meaning,
      origin: `loan:${donor.id}`,
      weight: 1,
      tags: donorRoot.tags ?? [],
      loanOrigin: { donorCultureId: donor.id, edgeId: edge.id },
    });
  }

  const previewCulture: Culture = { ...borrower, roots: [...borrower.roots, ...loanedRoots] };
  const sampleRng = rngFrom(`${edge.id}::contact::samples`);
  const samples = generateBatch(previewCulture, category, 3, "sound", sampleRng);

  return { loanedRoots, samples };
}

/** The one explicit, user-consented mutation point for contact: pushes any loanedRoots not
 *  already present (by lowercase form) onto the borrower's SAVED roots[]. Additive — new
 *  root entries, never a re-mint of an existing one — so this doesn't touch the
 *  stable-minting promise. Caller is responsible for persisting the culture afterward. */
export function acceptLoanedRoots(borrower: Culture, loanedRoots: Root[]): void {
  const existingForms = new Set(borrower.roots.map(r => r.form.toLowerCase()));
  for (const r of loanedRoots) {
    if (!existingForms.has(r.form.toLowerCase())) {
      borrower.roots.push(r);
      existingForms.add(r.form.toLowerCase());
    }
  }
  refreshSamples(borrower);
}

// ---------------------------------------------------------------- time

export interface WorldAge { label: string; from: number; }
/** The world's calendar: the current year, and named ages that label stretches of it. */
export interface World { now: number; ages: WorldAge[]; }

/** The age a year falls in, or "" if it is before the first one. */
export function ageAt(world: World, year: number): string {
  return world.ages.filter(a => a.from <= year).sort((a, b) => b.from - a.from)[0]?.label ?? "";
}

/** "250 to 900 (Old to Middle), no longer spoken". Empty for an undated language. */
export function periodText(culture: Culture, world?: World): string {
  const status = culture.status ?? "living";
  const fate = status === "dead" ? "no longer spoken" : status === "liturgical" ? "now only liturgical" : "";
  if (!culture.period) return fate;
  const { from, to } = culture.period;
  let text = to === undefined ? `from ${from}` : `${from} to ${to}`;
  if (world) {
    const a = ageAt(world, from), b = ageAt(world, to ?? world.now);
    if (a || b) text += ` (${a && b && a !== b ? `${a} to ${b}` : a || b})`;
  }
  return fate ? `${text}, ${fate}` : text;
}

/** Mint a display name for a language from a source language's own generator. */
export function mintLanguageName(source: Culture, taken: Iterable<string>, rng?: () => number): string {
  const used = new Set([...taken].map(n => n.toLowerCase()));
  const free = generateBatch(source, "personal", 12, undefined, undefined, rng).map(g => g.name).filter(n => !used.has(n.toLowerCase()));
  if (free.length) return rng ? free.sort((a, b) => a.length - b.length)[0] : free[0];
  const base = placeholderName(source);
  let name = base;
  for (let i = 2; used.has(name.toLowerCase()); i++) name = `${base}${i}`;
  return name;
}

// ---------------------------------------------------------------- language page (living note)

const MANAGED_START = "<!-- lf:managed:start -->";
const MANAGED_END = "<!-- lf:managed:end -->";

/** Mint a native-sounding throwaway display name from the culture's own elements. */
export function placeholderName(culture: Culture): string {
  const rng = rngFrom(`${culture.seed}::placeholder`);
  const start = pick(rng, culture.elements.start);
  const endRaw = pick(rng, culture.elements.end).replace(/^-/, "");
  let form = (start + endRaw).toLowerCase().replace(/[aeiou]{3,}/g, m => m.slice(0, 2));
  if (form.length < 3) form = start.toLowerCase() + "a" + endRaw.toLowerCase();
  return form[0].toUpperCase() + form.slice(1);
}

/** Regenerate stored page specimens. Call only on material change (elements/roots). */
export function refreshSamples(culture: Culture): void {
  const salt = `${culture.roots.length}:${culture.elements.start.join(",")}:${culture.elements.end.join(",")}`;
  const card = makeCultureCard(culture, salt.length);
  culture.sampleNames = card.samples.map(s => ({
    name: s.name,
    pronunciation: s.pronunciation,
    category: s.category,
    gloss: s.gloss,
    className: s.className,
  }));
}

/** Display-only rename. Identity (`id`) and lineage (`parentIds`) are untouched. */
export function renameCulture(culture: Culture, newName: string, translatedName?: string): void {
  culture.name = newName.trim();
  if (translatedName !== undefined) {
    const t = translatedName.trim();
    culture.translatedName = t || undefined;
  }
  culture.summary = oneBreath(culture);
}

function renderFrontmatter(culture: Culture, kind: "language" | "glossary" = "language"): string {
  const lines = [
    "---",
    `lf-id: ${JSON.stringify(culture.id)}`,
    `lf-kind: ${kind}`,
    `languageforge-culture: ${culture.name}`,
    ...(culture.translatedName ? [`translated-name: ${JSON.stringify(culture.translatedName)}`] : []),
    `seed: ${JSON.stringify(culture.seed)}`,
    `mood: ${culture.mood}`,
    `register: ${culture.register}`,
    `packs: [${culture.appliedPacks.join(", ")}]`,
    "---",
  ];
  return lines.join("\n");
}

function glossaryNoteTitle(culture: Culture): string {
  return `${culture.name} Glossary`;
}

function renderManagedInner(culture: Culture, allCultures: Culture[], world?: World): string {
  const lines: string[] = [];
  lines.push(`# ${culture.name}`);
  lines.push("");
  if (culture.translatedName?.trim()) {
    lines.push(`*${culture.translatedName.trim()}*`);
    lines.push("");
  }
  lines.push(`> ${culture.summary || oneBreath(culture)}`);
  lines.push("");
  const when = periodText(culture, world);
  if (when) {
    lines.push(`Spoken: ${when}.`);
    lines.push("");
  }
  if (culture.fromNames?.length) {
    lines.push(`Seeded from your own names: ${culture.fromNames.join(", ")}.`);
    lines.push("");
  }
  const tradition = culture.traditionId ? NAMING_TRADITIONS[culture.traditionId] : undefined;
  if (tradition) {
    lines.push(`Naming tradition: ${tradition.label}.`);
    lines.push("");
  }

  const parents = (culture.parentIds ?? [])
    .map(id => allCultures.find(c => c.id === id))
    .filter((c): c is Culture => !!c);
  const descendants = allCultures.filter(c => c.parentIds?.includes(culture.id));
  if (parents.length > 0 || descendants.length > 0) {
    lines.push("## Family");
    lines.push("");
    const packLabel = culture.driftPackIds?.length ? ` via ${culture.driftPackIds.join(" + ")}` : "";
    const wiki = (c: Culture) => `[[${c.name}]]`;
    if (parents.length === 1) {
      if (parents[0].reconstructedFrom === culture.id) lines.push(`Its ancestor was reconstructed from ${culture.name}'s own words.`, "");
      lines.push(`${culture.relation === "stage" ? "Grew out of" : "Descended from"}: ${wiki(parents[0])} (generation ${culture.generation ?? 1}, drift: ${culture.driftLevel ?? "unknown"}${packLabel})`);
    } else if (parents.length >= 2) {
      lines.push(`Merged from: ${parents.map(wiki).join(" + ")} (generation ${culture.generation ?? 1}, contact drift: ${culture.driftLevel ?? "unknown"}${packLabel})`);
    }
    if (culture.driftPackIds?.length) {
      const flavor = culture.driftPackIds
        .map(id => DRIFT_PACKS[id]?.plainDescription)
        .filter((s): s is string => !!s)
        .join(" ");
      if (flavor) lines.push(`*${flavor}*`);
    }
    if (culture.soundChanges?.length) {
      lines.push("");
      lines.push(`Sound changes, in order: ${culture.soundChanges.map(describeSoundChange).join("; ")}.`);
    }
    if (descendants.length > 0) {
      const later = descendants.filter(c => c.relation === "stage"), daughters = descendants.filter(c => c.relation !== "stage");
      if (later.length) lines.push(`Became: ${later.map(wiki).join(", ")}`);
      if (daughters.length) lines.push(`Descendants: ${daughters.map(wiki).join(", ")}`);
    }
    lines.push("");
  }

  lines.push("## Sample names");
  lines.push("");
  const samples = culture.sampleNames?.length
    ? culture.sampleNames
    : makeCultureCard(culture).samples.map(s => ({
      name: s.name, pronunciation: s.pronunciation, category: s.category,
      gloss: s.gloss, className: s.className,
    }));
  for (const s of samples) {
    let line = `- **${s.name}** (${s.category}) — say it: *${s.pronunciation}*`;
    if (s.gloss) {
      line += ` — "${s.gloss}"`;
      if (s.className) line += ` (${s.className})`;
    } else if (s.className) {
      line += ` (${s.className})`;
    }
    lines.push(line);
  }
  lines.push("");

  lines.push("## Accepted names");
  lines.push("");
  for (const n of culture.registry) lines.push(`- ${n[0].toUpperCase() + n.slice(1)}`);
  lines.push("");

  lines.push("## Import");
  lines.push("");
  lines.push("Paste romanised names (Latin letters) via **Import names…** to bend this language's sounds. Raw non-Latin script is skipped.");
  lines.push("");
  if (culture.importedNames?.length) {
    lines.push("Imported into this language:");
    lines.push("");
    for (const n of culture.importedNames) lines.push(`- ${n}`);
    lines.push("");
  } else if (culture.fromNames?.length) {
    lines.push(`Seeded at creation from: ${culture.fromNames.join(", ")}.`);
    lines.push("");
  } else {
    lines.push("_No names imported yet._");
    lines.push("");
  }

  lines.push("## Name classes");
  lines.push("");
  ensureCultureClasses(culture);
  if (culture.gendered === false) {
    lines.push("_Gender marking off — feminine/masculine hidden; custom classes still apply._");
    lines.push("");
  }
  lines.push("| Class | Endings | Roots | Meaning | Sample |");
  lines.push("|---|---|---|---|---|");
  for (const cls of visibleClasses(culture)) {
    const ends = resolveClassEndings(culture, cls).join(", ") || "—";
    let roots = "—";
    if (cls.rootPolicy) {
      const bits = [...cls.rootPolicy.include];
      if (cls.rootPolicy.exclude?.length) bits.push(`−${cls.rootPolicy.exclude.join(",−")}`);
      roots = `${cls.rootPolicy.mode}: ${bits.join(", ")}`;
    }
    const meaning = cls.generation ?? "inherit";
    const classSamples = classSpecimens(culture, cls.id, 2).join(", ") || "—";
    lines.push(`| ${cls.label} | ${ends} | ${roots} | ${meaning} | ${classSamples} |`);
  }
  lines.push("");

  lines.push("## Sound elements");
  lines.push("");
  lines.push(`Starts: ${culture.elements.start.join(", ")}`);
  lines.push("");
  lines.push(`Middles: ${culture.elements.middle.join(", ")}`);
  lines.push("");
  lines.push(`Endings: ${culture.elements.end.join(", ")}`);
  lines.push("");

  lines.push(`Glossary: [[${glossaryNoteTitle(culture)}]]`);
  lines.push("");

  return lines.join("\n");
}

function hasHeading(text: string, heading: string): boolean {
  return new RegExp(`(^|\\n)## ${heading}(\\s|$)`).test(text);
}

/** Pull user Description prose from a language page body (between ## Description and the next heading / managed block). */
export function extractDescriptionFromPage(body: string | undefined | null): string {
  if (!body) return "";
  const after = body.split(/^## Description[^\S\n]*$/m)[1];
  return after ? after.split(/^## |^<!-- lf:managed:start -->/m)[0].trim() : "";
}

const WHEN_TEXT: Record<DriftWhen, string> = {
  always: "everywhere", intervocalic: "between vowels", initial: "at the start of a word",
  final: "at the end of a word", after_vowel: "after a vowel", before_vowel: "before a vowel",
  after_consonant: "after a consonant", before_consonant: "before a consonant",
  unstressed: "in unstressed syllables",
};

function describeSoundChange(c: SoundChange): string {
  if (c.before || c.after || /[A-Z1-9]/.test(c.from + c.to)) return c.gloss;
  return `${c.to ? `${c.from} > ${c.to}` : `${c.from} is lost`} ${WHEN_TEXT[c.when]}`;
}

/** "*draktakar > draktaghar", oldest form starred. Empty for a word with no ancestor. */
function historyCell(root: Root, culture: Culture, allCultures: Culture[]): string {
  const steps = traceWord(root, culture, allCultures);
  if (steps.length < 2) return "";
  const path = steps.map((s, i) => {
    let text = (i === 0 ? "\\*" : "") + s.form.toLowerCase();
    if (s.blendedWith) text += ` (blended with ${s.blendedWith.map(e => e.form.toLowerCase()).join(", ")})`;
    if (s.irregular) text += ` (irregular; expected ${s.irregular.expected.toLowerCase()})`;
    return text;
  });
  return path.join(" > ");
}

function renderGlossaryManagedInner(culture: Culture, allCultures: Culture[]): string {
  const lines: string[] = [];
  lines.push(`# ${glossaryNoteTitle(culture)}`);
  lines.push("");
  lines.push(`Part of [[${culture.name}]].`);
  lines.push("");
  const inherited = culture.roots.some(r => r.etyma?.length);
  lines.push(inherited ? "| Form | Meaning | Frequency | History |" : "| Form | Meaning | Frequency |");
  lines.push(inherited ? "|---|---|---|---|" : "|---|---|---|");
  for (const r of culture.roots.slice().sort((a, b) => b.weight - a.weight)) {
    const row = `| ${r.form} | ${r.meaning} | ${weightLabel(r.weight)} |`;
    lines.push(inherited ? `${row} ${historyCell(r, culture, allCultures)} |` : row);
  }
  lines.push("");
  return lines.join("\n");
}

/** Merge-aware glossary page companion to the language note. */
export function renderGlossaryPage(culture: Culture, allCultures: Culture[] = [], existingBody?: string): string {
  const fm = renderFrontmatter(culture, "glossary");
  const managed = `${MANAGED_START}\n${renderGlossaryManagedInner(culture, allCultures)}${MANAGED_END}`;
  if (!existingBody) return `${fm}\n\n${managed}\n`;

  let body = existingBody;
  const fmMatch = body.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  if (fmMatch) body = body.slice(fmMatch[0].length);

  const startIdx = body.indexOf(MANAGED_START);
  const endIdx = body.indexOf(MANAGED_END);
  if (startIdx >= 0 && endIdx > startIdx) {
    const before = body.slice(0, startIdx);
    const after = body.slice(endIdx + MANAGED_END.length);
    return `${fm}\n\n${(before + managed + after).replace(/^\s+/, "")}`;
  }
  const user = body.trim();
  return user ? `${fm}\n\n${managed}\n\n${user}\n` : `${fm}\n\n${managed}\n`;
}

/** Merge-aware language page. Regenerates the managed block; preserves everything outside it.
 *  Frontmatter sits at file start (Obsidian requirement) and is always rewritten from culture state.
 *  User-owned ## Description (top) and ## Notes (bottom) are created once and never overwritten. */
export function renderLanguagePage(
  culture: Culture,
  allCultures: Culture[] = [],
  existingBody?: string,
  world?: World,
): string {
  const fm = renderFrontmatter(culture, "language");
  const managed = `${MANAGED_START}\n${renderManagedInner(culture, allCultures, world)}${MANAGED_END}`;
  const descStub = "## Description\n\n";
  const notesStub = "## Notes\n";

  if (!existingBody) {
    return `${fm}\n\n${descStub}${managed}\n\n${notesStub}`;
  }

  let body = existingBody;
  const fmMatch = body.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  if (fmMatch) body = body.slice(fmMatch[0].length);

  const startIdx = body.indexOf(MANAGED_START);
  const endIdx = body.indexOf(MANAGED_END);

  if (startIdx >= 0 && endIdx > startIdx) {
    let before = body.slice(0, startIdx);
    const after = body.slice(endIdx + MANAGED_END.length);
    if (!hasHeading(before + after, "Description") && !hasHeading(before, "Description")) {
      before = descStub + before;
    }
    let spliced = before + managed + after;
    if (!hasHeading(spliced, "Notes")) spliced = spliced.replace(/\s*$/, "") + `\n\n${notesStub}`;
    return `${fm}\n\n${spliced.replace(/^\s+/, "")}`;
  }

  // Migration: old note without delimiters — preserve as user content below managed.
  const user = body.trim();
  let migrated = `${fm}\n\n${descStub}${managed}\n\n`;
  if (user) migrated += `${user}\n\n`;
  if (!hasHeading(migrated, "Notes")) migrated += notesStub;
  return migrated;
}

/** @deprecated Prefer renderLanguagePage — kept as a thin alias for older call sites. */
export function cultureNote(culture: Culture, allCultures: Culture[] = []): string {
  return renderLanguagePage(culture, allCultures);
}
