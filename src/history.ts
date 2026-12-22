// history.ts: time. Turns years into sound change, dates a derivation, and proposes and
// builds a whole family from a proto-language down to the present. Pure and host-neutral.

import {
  Culture, DRIFT_PACKS, DriftAmount, LanguageStatus, SpellingMode, World, WorldAge,
  ageAt, deriveAncestor, deriveCulture, forecastDrift, mintLanguageName, rngFrom, shortHash,
} from "./engine";

export type ChangeRate = "conservative" | "normal" | "fast";
/** At a normal rate a language goes through one wave of a sound-change pack in this time. */
export const YEARS_PER_WAVE = 500;
const RATE_FACTOR: Record<ChangeRate, number> = { conservative: 0.5, normal: 1, fast: 2 };
/** Beyond this a language is unrecognisable anyway, and packs have cycled. */
const MAX_WAVES = 6;

export function defaultWorld(now = 1000): World {
  return {
    now,
    ages: [
      { label: "Ancient", from: now - 3000 }, { label: "Old", from: now - 1500 },
      { label: "Middle", from: now - 800 }, { label: "Modern", from: now - 300 },
    ],
  };
}

export const formatAges = (ages: WorldAge[]): string => ages.map(a => `${a.label}: ${a.from}`).join(", ");

/** Read "Ancient: -2000, Old: -500". Null if any entry does not parse. */
export function parseAges(text: string): WorldAge[] | null {
  const out: WorldAge[] = [];
  for (const part of text.split(/[,\n]/).map(s => s.trim()).filter(Boolean)) {
    const m = part.match(/^(.+?)\s*:\s*(-?\d+)$/);
    if (!m) return null;
    out.push({ label: m[1].trim(), from: Number(m[2]) });
  }
  return out.sort((a, b) => a.from - b.from);
}

/** A whole year from user input, or null. */
export function parseYear(text: string): number | null {
  return /^\s*-?\d+\s*$/.test(text) ? Number(text) : null;
}

export function wavesForSpan(years: number, rate: ChangeRate = "normal"): number {
  return Math.min(MAX_WAVES, Math.max(0, years) / YEARS_PER_WAVE * RATE_FACTOR[rate]);
}

/** Why a language cannot have these dates, or null if it can. */
export function checkDates(
  dates: { from: number; to?: number; status?: LanguageStatus }, world: World, parents: Culture[] = [], children: Culture[] = [],
): string | null {
  const { from, to } = dates;
  if (from > world.now) return `It cannot begin after the current year, ${world.now}.`;
  if (to !== undefined && to <= from) return "It has to end after it begins.";
  if (to !== undefined && to > world.now) return `It cannot end after the current year, ${world.now}.`;
  if ((dates.status ?? "living") === "living" && to !== undefined) return "A living language has no end year.";
  for (const p of parents) {
    if (!p.period) continue;
    if (from <= p.period.from) return `It has to begin after ${p.name} does, in ${p.period.from}.`;
    if (p.period.to !== undefined && from > p.period.to) return `${p.name} was no longer spoken after ${p.period.to}.`;
  }
  for (const c of children) {
    if (!c.period) continue;
    if (c.period.from <= from) return `${c.name} came from it in ${c.period.from}, so it has to begin earlier.`;
    if (to !== undefined && c.period.from > to) return `${c.name} came from it in ${c.period.from}, so it cannot end before then.`;
  }
  return null;
}

/** Why `parent` cannot turn into a later stage at `from`, or null if it can. */
export function checkStage(parent: Culture, from: number | undefined, children: Culture[]): string | null {
  const already = children.find(c => c.relation === "stage");
  if (already) return `${parent.name} has already become ${already.name}. Make this a branch, or add the stage to ${already.name}.`;
  const later = from === undefined ? undefined : children.find(c => c.period && c.period.from > from);
  return later ? `${later.name} branched off ${parent.name} in ${later.period!.from}, so ${parent.name} cannot end in ${from}.` : null;
}

/** Why the world's clock cannot be set this way, or null if it can. */
export function checkWorld(world: World, cultures: Culture[]): string | null {
  const late = cultures.find(c => c.period && Math.max(c.period.from, c.period.to ?? c.period.from) > world.now);
  return late ? `${late.name} has dates after ${world.now}. Change those first.` : null;
}

/** "Old Velari" to "Middle Velari", from the world's ages; otherwise "Late Velari". */
export function suggestStageName(parent: Culture, world: World, taken: string[], from?: number): string {
  const labels = [...world.ages.map(a => a.label), "Old", "Middle", "Modern", "Late"];
  const prefix = labels.find(l => parent.name.startsWith(`${l} `));
  const base = parent.name.slice(prefix ? prefix.length + 1 : 0).replace(/^Proto-/, "");
  const used = new Set(taken.map(n => n.toLowerCase()));
  const age = from === undefined ? "" : ageAt(world, from);
  const options = [age, "Late"].filter(l => l && l !== prefix).map(l => `${l} ${base}`);
  return options.find(n => !used.has(n.toLowerCase())) ?? mintLanguageName(parent, taken);
}

/** A language and everything that comes from it. An ancestor worked out backwards does not
 *  own the language it was worked out from, so that one is not included. */
export function withDescendants(cultures: Culture[], id: string): Culture[] {
  const byId = new Map(cultures.map(c => [c.id, c]));
  const ids = new Set([id]);
  const owned = (c: Culture) => c.parentIds?.some(p => ids.has(p) && byId.get(p)?.reconstructedFrom !== c.id);
  for (let size = 0; size !== ids.size;) {
    size = ids.size;
    for (const c of cultures) if (owned(c)) ids.add(c.id);
  }
  return cultures.filter(c => ids.has(c.id));
}

/** Recount generations below a language whose place in the tree has moved. */
function recountBelow(cultures: Culture[], top: Culture): void {
  const kids = cultures.filter(c => c.parentIds?.includes(top.id));
  for (const kid of kids) {
    const parents = cultures.filter(c => kid.parentIds!.includes(c.id));
    kid.generation = Math.max(...parents.map(p => p.generation ?? 0)) + 1;
    recountBelow(cultures, kid);
  }
}

/** Remove a language and its descendants. A language that had turned into a removed stage
 *  goes back to being in use, and one that loses its reconstructed ancestor goes back to
 *  having none. */
export function removeLanguage(cultures: Culture[], id: string): Culture[] {
  const gone = withDescendants(cultures, id);
  const kept = cultures.filter(c => !gone.includes(c));
  for (const c of kept) {
    if (gone.some(g => g.relation === "stage" && g.parentIds?.[0] === c.id)) {
      delete c.status;
      if (c.period) c.period = { from: c.period.from };
    }
    if (gone.some(g => g.reconstructedFrom === c.id && c.parentIds?.includes(g.id))) {
      for (const key of ["parentIds", "relation", "driftMode", "driftLevel", "driftPackIds", "driftWaves", "driftProgress", "soundChanges", "wear"] as const) delete c[key];
      c.roots = c.roots.map(r => { const own = { ...r }; delete own.etyma; delete own.irregular; return own; });
      delete c.generation;
      recountBelow(kept, c);
    }
  }
  return kept;
}

export interface AncestorRequest {
  name: string;
  relation: "stage" | "branch";
  /** The year the ancestor's words date from; needed when the language itself is dated. */
  from?: number;
  rate?: ChangeRate;
  drift?: DriftAmount;
  packId: string;
}

/** How far back an ancestor lies: from the years when the language is dated. */
export function driftBefore(child: Culture, d: Pick<AncestorRequest, "from" | "rate" | "drift">): DriftAmount {
  return child.period && d.from !== undefined ? wavesForSpan(child.period.from - d.from, d.rate) : d.drift ?? "sister";
}

/** Why a language cannot be given an ancestor from this year, or null if it can. */
export function checkAncestor(child: Culture, from?: number): string | null {
  if (child.parentIds?.length) return `${child.name} already has an ancestor.`;
  if (child.period && (from === undefined || from >= child.period.from)) return `The ancestor has to begin before ${child.name} does, in ${child.period.from}.`;
  return null;
}

/** Give a language an ancestor. Returns the whole list with the ancestor added; the language
 *  keeps its id and every word. */
export function addAncestor(cultures: Culture[], child: Culture, d: AncestorRequest): { ancestor: Culture; cultures: Culture[] } {
  const made = deriveAncestor(child, d.name, driftBefore(child, d), d.packId, d.relation);
  if (child.period && d.from !== undefined) made.ancestor.period = { from: d.from, to: child.period.from };
  const next = cultures.map(c => c.id === child.id ? made.child : c);
  next.push(made.ancestor);
  recountBelow(next, made.child);
  return { ancestor: made.ancestor, cultures: next };
}

export function suggestAncestorName(child: Culture, relation: "stage" | "branch", world: World, taken: string[], from?: number): string {
  const labels = [...world.ages.map(a => a.label), "Old", "Middle", "Modern", "Late", "Early"];
  const prefix = labels.find(l => child.name.startsWith(`${l} `));
  const base = child.name.slice(prefix ? prefix.length + 1 : 0).replace(/^Proto-/, "");
  const used = new Set(taken.map(n => n.toLowerCase()));
  const age = from === undefined ? "" : ageAt(world, from);
  const options = relation === "branch" ? [`Proto-${base}`, `Pre-${base}`]
    : [age, "Old", "Early"].filter(l => l && l !== prefix).map(l => `${l} ${base}`);
  return options.find(n => !used.has(n.toLowerCase())) ?? mintLanguageName(child, taken);
}

export interface DatedDerivation {
  name: string;
  relation: "stage" | "branch";
  /** Required when the parent is dated; the gap sets the drift. */
  from?: number;
  rate?: ChangeRate;
  /** Used only when there are no years to work from. */
  drift?: DriftAmount;
  packIds: string[];
  overrides?: { environment?: string; packs?: string[]; id?: string };
  spelling?: SpellingMode;
}

/** How much a derivation will drift: from the years between the two when both are dated. */
export function driftFor(parent: Culture, d: Pick<DatedDerivation, "from" | "rate" | "drift">): DriftAmount {
  return parent.period && d.from !== undefined
    ? wavesForSpan(d.from - parent.period.from, d.rate)
    : d.drift ?? "sister";
}

/** Derive a daughter or a later stage. Does not touch the parent: see `closeForStage`. */
export function deriveInTime(parent: Culture, d: DatedDerivation): Culture {
  const child = deriveCulture(parent, d.name, driftFor(parent, d), d.packIds, d.overrides, d.spelling);
  child.relation = d.relation;
  if (parent.period && d.from !== undefined) child.period = { from: d.from };
  return child;
}

/** Once a later stage is accepted, the earlier one is no longer anyone's mother tongue. */
export function closeForStage(parent: Culture, stage: Culture): void {
  if (stage.relation !== "stage") return;
  if ((parent.status ?? "living") === "living") parent.status = "dead";
  if (parent.period && stage.period) parent.period = { from: parent.period.from, to: stage.period.from };
}

// ---------------------------------------------------------------- the history builder

export interface HistoryNode {
  key: string;
  parentKey: string | null;   // null = comes straight from the proto-language
  name: string;
  relation: "stage" | "branch";
  from: number;
  /** For a line that died out. Other end years follow from what came next. */
  to?: number;
  status: LanguageStatus;
  packIds: string[];
  rate: ChangeRate;
}

export interface HistoryPlan { seed: string; start: number; nodes: HistoryNode[]; }

export interface HistoryRequest {
  start: number;
  living: number;
  extinct: number;
  rate: ChangeRate;
  seed: string;
  /** Names already used elsewhere. */
  taken?: string[];
}

function datedProto(proto: Culture, start: number): Culture {
  return { ...proto, period: { ...proto.period, from: proto.period?.from ?? start } };
}

function buildNode(parent: Culture, node: HistoryNode, plan: { seed: string }, protoId: string): Culture {
  const c = deriveInTime(parent, {
    name: node.name.trim(), relation: node.relation, from: node.from, rate: node.rate, packIds: node.packIds,
    // Stable ids: rebuilding an edited plan leaves every untouched language exactly as it was.
    overrides: { id: `history::${shortHash(protoId + plan.seed)}::${node.key}` },
  });
  c.status = node.status;
  return c;
}

/** Propose a dated family tree from `proto` to the present: groups split, lines pass through
 *  named stages, and `extinct` side lines die out. Everything in it can be edited. */
export function proposeHistory(proto: Culture, req: HistoryRequest, world: World): HistoryPlan {
  const rng = rngFrom(`${proto.id}::history::${req.seed}`);
  const plan: HistoryPlan = { seed: req.seed, start: proto.period?.from ?? req.start, nodes: [] };
  const depth = world.now - plan.start;
  const between = (lo: number, hi: number) => lo + rng() * (hi - lo);
  const grid = depth >= 1000 ? 10 : 1;
  const year = (y: number, after: number) => Math.min(world.now - 1, Math.max(after + 1, Math.round(y / grid) * grid));
  const taken = [...(req.taken ?? []), proto.name];
  let nextKey = 1;

  const choosePack = (parent: Culture, from: number, siblings: string[], inherited?: string): string => {
    const waves = wavesForSpan(from - parent.period!.from, req.rate);
    const options = Object.keys(DRIFT_PACKS)
      .filter(id => DRIFT_PACKS[id].appliesTo === "descent" && !siblings.includes(id))
      .map(id => ({ id, share: forecastDrift(parent, id, waves).share }))
      .sort((a, b) => b.share - a.share);
    const lively = options.filter(o => o.share >= 0.15);
    // A line tends to keep changing the way it has been changing.
    if (inherited && rng() < 0.5 && lively.some(o => o.id === inherited)) return inherited;
    const pool = lively.length ? lively : options.slice(0, 1);
    return pool[Math.floor(rng() * pool.length)].id;
  };

  const add = (parent: Culture, parentKey: string | null, node: Omit<HistoryNode, "key" | "parentKey" | "rate">): { key: string; culture: Culture } => {
    const full: HistoryNode = { ...node, key: `n${nextKey++}`, parentKey, rate: req.rate };
    plan.nodes.push(full);
    taken.push(full.name);
    return { key: full.key, culture: buildNode(parent, full, plan, proto.id) };
  };

  /** One line of descent through its stages, to the present or to extinction. */
  const growLine = (parent: Culture, parentKey: string | null, first: number, pack: string, dies: boolean, asStage: boolean): void => {
    const end = dies ? year(between(first + (world.now - first) * 0.35, world.now - (world.now - first) * 0.1), first) : world.now;
    const span = end - first;
    const stages = span < 400 ? 1 : span < 900 || dies ? 2 : 3;
    const lastFrom = stages === 1 ? first : end - Math.min(350, span * 0.3);
    const base = mintLanguageName(parent, taken, rng);
    taken.push(base);
    const labels = stages === 1 ? [base] : stages === 2 ? [`Old ${base}`, base] : [`Old ${base}`, `Middle ${base}`, base];
    let at = parent, key = parentKey, before = first, usedPack = pack;
    labels.forEach((name, i) => {
      const from = i === 0 ? first : year(first + (lastFrom - first) * i / (stages - 1), before);
      if (i > 0) usedPack = choosePack(at, from, [], usedPack);
      const last = i === stages - 1;
      const status: LanguageStatus = !last ? "dead" : !dies ? "living" : rng() < 0.3 ? "liturgical" : "dead";
      const made = add(at, key, {
        name, relation: i > 0 || asStage ? "stage" : "branch", from, status, packIds: [usedPack],
        ...(last && dies ? { to: end } : {}),
      });
      at = made.culture; key = made.key; before = from;
    });
  };

  /** Split a group into two or three, until each group is a single line. */
  const split = (parent: Culture, parentKey: string | null, lines: boolean[]): void => {
    const from0 = parent.period!.from;
    const room = world.now - from0;
    const splitAt = year(from0 + Math.min(1500, room * between(0.2, 0.35)), from0);
    if (lines.length === 1) {
      growLine(parent, parentKey, splitAt, choosePack(parent, splitAt, []), lines[0], true);
      return;
    }
    const groups: boolean[][] = Array.from({ length: lines.length >= 5 && rng() < 0.5 ? 3 : 2 }, () => []);
    lines.forEach((dies, i) => groups[i < groups.length ? i : Math.floor(rng() * groups.length)].push(dies));
    const siblings: string[] = [];
    groups.forEach((group, i) => {
      // daughters part company over a few generations, not in one year
      const from = year(splitAt + i * Math.min(120, room * 0.04), from0);
      const pack = choosePack(parent, from, siblings);
      siblings.push(pack);
      if (group.length === 1) { growLine(parent, parentKey, from, pack, group[0], false); return; }
      const base = mintLanguageName(parent, taken, rng);
      taken.push(base);
      const made = add(parent, parentKey, {
        name: `Proto-${base}`, relation: "branch", from, status: "dead", packIds: [pack],
      });
      split(made.culture, made.key, group);
    });
  };

  const lines = [...new Array<boolean>(req.living).fill(false), ...new Array<boolean>(req.extinct).fill(true)];
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [lines[i], lines[j]] = [lines[j], lines[i]];
  }
  split(datedProto(proto, plan.start), null, lines);
  return plan;
}

/** Remove a language from a plan, with everything that comes from it. */
export function removeFromPlan(plan: HistoryPlan, key: string): HistoryPlan {
  const gone = new Set([key]);
  for (const n of plan.nodes) if (n.parentKey && gone.has(n.parentKey)) gone.add(n.key);
  return { ...plan, nodes: plan.nodes.filter(n => !gone.has(n.key)) };
}

/** End years that follow from what came next. Undefined = still in use, or nothing says. */
function endOf(plan: HistoryPlan, key: string | null): number | undefined {
  const kids = plan.nodes.filter(n => n.parentKey === key);
  const stage = kids.find(n => n.relation === "stage");
  if (stage) return stage.from;
  const node = plan.nodes.find(n => n.key === key);
  if (node?.to !== undefined) return node.to;
  return kids.length && node?.status !== "living" ? Math.max(...kids.map(n => n.from)) : undefined;
}

/** Everything wrong with a plan, in words, as `{key, problem}`. Empty = ready to build. */
export function checkPlan(proto: Culture, plan: HistoryPlan, world: World, taken: string[] = []): { key: string | null; problem: string }[] {
  const out: { key: string | null; problem: string }[] = [];
  if (!plan.nodes.length) out.push({ key: null, problem: "There are no languages in this history." });
  const names = new Map<string, number>();
  for (const n of [...taken, proto.name, ...plan.nodes.map(x => x.name)].map(s => s.trim().toLowerCase())) names.set(n, (names.get(n) ?? 0) + 1);
  for (const n of plan.nodes) {
    const say = (problem: string) => out.push({ key: n.key, problem: `${n.name.trim() || "Unnamed"}: ${problem}` });
    const parent = plan.nodes.find(p => p.key === n.parentKey);
    const parentName = parent?.name ?? proto.name, parentFrom = parent?.from ?? plan.start;
    const parentEnd = endOf(plan, n.parentKey) ?? (parent ? undefined : proto.period?.to);
    const end = endOf(plan, n.key);
    const kids = plan.nodes.filter(k => k.parentKey === n.key);
    if (!n.name.trim()) say("needs a name.");
    else if ((names.get(n.name.trim().toLowerCase()) ?? 0) > 1) say("another language already has this name.");
    if (n.from <= parentFrom) say(`has to begin after ${parentName} does, in ${parentFrom}.`);
    if (n.from > world.now) say(`cannot begin after the current year, ${world.now}.`);
    if (parentEnd !== undefined && n.from > parentEnd) say(`begins after ${parentName} ended, in ${parentEnd}.`);
    if (kids.filter(k => k.relation === "stage").length > 1) say("has two next stages; make one of them a branch.");
    if (n.status === "living" && kids.some(k => k.relation === "stage")) say("has a later stage, so it cannot still be living.");
    if (n.status !== "living" && end === undefined) say("needs an end year, because it is no longer spoken.");
    if (end !== undefined && end <= n.from) say("has to end after it begins.");
    if (end !== undefined && end > world.now) say(`cannot end after the current year, ${world.now}.`);
  }
  return out;
}

/** Turn a checked plan into languages. Returns a dated copy of the proto-language as well;
 *  neither it nor the daughters are saved here. */
export function buildHistory(proto: Culture, plan: HistoryPlan): { proto: Culture; cultures: Culture[] } {
  const root = datedProto(proto, plan.start);
  const made = new Map<string, Culture>();
  for (const n of plan.nodes) {
    const parent = n.parentKey === null ? root : made.get(n.parentKey);
    if (!parent) throw new Error(`buildHistory: ${n.name} comes before its parent in the plan`);
    made.set(n.key, buildNode(parent, n, plan, proto.id));
  }
  for (const n of plan.nodes) {
    const c = made.get(n.key)!;
    const to = n.status === "living" ? undefined : endOf(plan, n.key);
    c.period = to === undefined ? { from: n.from } : { from: n.from, to };
  }
  // The proto-language gives way to its daughters.
  const end = endOf(plan, null) ?? Math.max(...plan.nodes.filter(n => n.parentKey === null).map(n => n.from));
  root.period = { from: root.period!.from, to: Math.max(end, root.period!.to ?? end) };
  if ((root.status ?? "living") === "living") root.status = "dead";
  return { proto: root, cultures: [...made.values()] };
}
