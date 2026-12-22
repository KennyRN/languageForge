// Visual genealogy chart for cultures: parents above, siblings across,
// merge parents joined by a marriage mark with children beneath the union.
// Forests pack left→right: most complex trees first, isolated languages last.

import { Culture, World, periodText } from "./engine";

const NODE_W = 112;
const NODE_H = 36;
const H_GAP = 28;
const V_GAP = 72;
const PAD = 12;
const UNION_R = 10;
const FOREST_GAP = 48; // space between separate family forests

interface PlacedNode {
  id: string;
  name: string;
  cx: number; // center x
  cy: number; // center y
}

interface PlacedUnion {
  key: string;
  parentIds: string[];
  childIds: string[];
  cx: number;
  cy: number;
}

interface Edge {
  x1: number; y1: number;
  x2: number; y2: number;
  childIds?: string[]; // which child nodes this segment leads to (for hover highlight)
}

interface Layout {
  width: number;
  height: number;
  nodes: PlacedNode[];
  unions: PlacedUnion[];
  edges: Edge[];
}

function generationOf(c: Culture, byId: Map<string, Culture>, memo: Map<string, number>, stack: Set<string>): number {
  if (memo.has(c.id)) return memo.get(c.id)!;
  if (stack.has(c.id)) return 0;
  if (c.generation !== undefined) {
    memo.set(c.id, c.generation);
    return c.generation;
  }
  const parents = (c.parentIds ?? []).map(id => byId.get(id)).filter((p): p is Culture => !!p);
  if (parents.length === 0) {
    memo.set(c.id, 0);
    return 0;
  }
  stack.add(c.id);
  const g = Math.max(...parents.map(p => generationOf(p, byId, memo, stack))) + 1;
  stack.delete(c.id);
  memo.set(c.id, g);
  return g;
}

function unionKey(parentIds: string[]): string {
  return [...parentIds].sort().join("+");
}

/** Undirected connected components via parent↔child links (incl. merges). */
function connectedComponents(cultures: Culture[]): Culture[][] {
  const byId = new Map(cultures.map(c => [c.id, c]));
  const adj = new Map<string, Set<string>>();
  for (const c of cultures) adj.set(c.id, new Set());

  for (const c of cultures) {
    for (const pid of c.parentIds ?? []) {
      if (!byId.has(pid)) continue;
      adj.get(c.id)!.add(pid);
      adj.get(pid)!.add(c.id);
    }
  }

  const seen = new Set<string>();
  const comps: Culture[][] = [];
  for (const c of cultures) {
    if (seen.has(c.id)) continue;
    const ids: string[] = [];
    const stack = [c.id];
    seen.add(c.id);
    while (stack.length) {
      const id = stack.pop()!;
      ids.push(id);
      for (const n of adj.get(id) ?? []) {
        if (seen.has(n)) continue;
        seen.add(n);
        stack.push(n);
      }
    }
    comps.push(ids.map(id => byId.get(id)!));
  }
  return comps;
}

/** Higher = more branching / deeper / more merges. */
function forestComplexity(members: Culture[]): number {
  if (members.length <= 1) return 0;
  const ids = new Set(members.map(c => c.id));
  let edges = 0;
  let merges = 0;
  let maxGen = 0;
  for (const c of members) {
    const pids = (c.parentIds ?? []).filter(id => ids.has(id));
    edges += pids.length;
    if (pids.length >= 2) merges++;
    maxGen = Math.max(maxGen, c.generation ?? 0);
  }
  // Prefer size, then depth, then merge count, then edge density
  return members.length * 100 + maxGen * 20 + merges * 15 + edges;
}

function offsetLayout(layout: Layout, dx: number): Layout {
  return {
    width: layout.width + dx,
    height: layout.height,
    nodes: layout.nodes.map(n => ({ ...n, cx: n.cx + dx })),
    unions: layout.unions.map(u => ({ ...u, cx: u.cx + dx })),
    edges: layout.edges.map(e => ({
      x1: e.x1 + dx, y1: e.y1,
      x2: e.x2 + dx, y2: e.y2,
      childIds: e.childIds,
    })),
  };
}

/** Layout one connected family (positions origin at PAD). */
function layoutConnectedForest(cultures: Culture[]): Layout {
  const byId = new Map(cultures.map(c => [c.id, c]));
  const genMemo = new Map<string, number>();
  const gen = new Map<string, number>();
  for (const c of cultures) {
    gen.set(c.id, generationOf(c, byId, genMemo, new Set()));
  }

  const unionsByKey = new Map<string, { parentIds: string[]; childIds: string[] }>();
  for (const c of cultures) {
    const pids = (c.parentIds ?? []).filter(id => byId.has(id));
    if (pids.length < 2) continue;
    const key = unionKey(pids);
    let u = unionsByKey.get(key);
    if (!u) {
      u = { parentIds: [...pids].sort(), childIds: [] };
      unionsByKey.set(key, u);
    }
    u.childIds.push(c.id);
  }

  const soloChildren = new Map<string, string[]>();
  for (const c of cultures) {
    const pids = (c.parentIds ?? []).filter(id => byId.has(id));
    if (pids.length !== 1) continue;
    const list = soloChildren.get(pids[0]) ?? [];
    list.push(c.id);
    soloChildren.set(pids[0], list);
  }

  const byGen = new Map<number, string[]>();
  for (const c of cultures) {
    const g = gen.get(c.id)!;
    const list = byGen.get(g) ?? [];
    list.push(c.id);
    byGen.set(g, list);
  }
  const maxGen = cultures.length === 0 ? 0 : Math.max(0, ...[...byGen.keys()]);

  const xIndex = new Map<string, number>();
  for (let g = 0; g <= maxGen; g++) {
    const ids = byGen.get(g) ?? [];
    ids.sort((a, b) => {
      const ca = byId.get(a)!;
      const cb = byId.get(b)!;
      if (g > 0) {
        const avg = (id: string) => {
          const pids = byId.get(id)?.parentIds ?? [];
          const slots = pids.map(p => xIndex.get(p)).filter((n): n is number => n !== undefined);
          if (slots.length === 0) return 0;
          return slots.reduce((s, n) => s + n, 0) / slots.length;
        };
        const d = avg(a) - avg(b);
        if (Math.abs(d) > 1e-6) return d;
      }
      return ca.name.localeCompare(cb.name);
    });
    ids.forEach((id, i) => xIndex.set(id, i));
    byGen.set(g, ids);
  }

  const nodePos = new Map<string, { cx: number; cy: number }>();
  const pitch = NODE_W + H_GAP;

  for (let g = 0; g <= maxGen; g++) {
    const ids = byGen.get(g) ?? [];
    const startX = PAD + NODE_W / 2;
    ids.forEach((id, i) => {
      nodePos.set(id, {
        cx: startX + i * pitch,
        cy: PAD + NODE_H / 2 + g * (NODE_H + V_GAP),
      });
    });
  }

  for (let iter = 0; iter < 4; iter++) {
    for (let g = 1; g <= maxGen; g++) {
      const ids = byGen.get(g) ?? [];
      const targets = ids.map(id => {
        const pids = byId.get(id)?.parentIds ?? [];
        const pxs = pids.map(p => nodePos.get(p)?.cx).filter((n): n is number => n !== undefined);
        const cx = pxs.length ? pxs.reduce((s, n) => s + n, 0) / pxs.length : nodePos.get(id)!.cx;
        return { id, cx };
      });
      targets.sort((a, b) => a.cx - b.cx || a.id.localeCompare(b.id));
      let cursor = PAD + NODE_W / 2;
      for (const t of targets) {
        const cx = Math.max(cursor, t.cx);
        const pos = nodePos.get(t.id)!;
        pos.cx = cx;
        cursor = cx + pitch;
      }
    }
    for (let g = 0; g < maxGen; g++) {
      for (const id of byGen.get(g) ?? []) {
        const kids: string[] = [...(soloChildren.get(id) ?? [])];
        for (const u of unionsByKey.values()) {
          if (u.parentIds.includes(id)) kids.push(...u.childIds);
        }
        const kxs = kids.map(k => nodePos.get(k)?.cx).filter((n): n is number => n !== undefined);
        if (kxs.length === 0) continue;
        const mean = kxs.reduce((s, n) => s + n, 0) / kxs.length;
        const pos = nodePos.get(id)!;
        pos.cx = pos.cx * 0.6 + mean * 0.4;
      }
      const ids = [...(byGen.get(g) ?? [])];
      ids.sort((a, b) => nodePos.get(a)!.cx - nodePos.get(b)!.cx || a.localeCompare(b));
      let cursor = PAD + NODE_W / 2;
      for (const id of ids) {
        const pos = nodePos.get(id)!;
        pos.cx = Math.max(cursor, pos.cx);
        cursor = pos.cx + pitch;
      }
    }
  }

  const placedUnions: PlacedUnion[] = [];
  for (const [key, u] of unionsByKey) {
    const pxs = u.parentIds.map(id => nodePos.get(id)?.cx).filter((n): n is number => n !== undefined);
    const pys = u.parentIds.map(id => nodePos.get(id)?.cy).filter((n): n is number => n !== undefined);
    const cys = u.childIds.map(id => nodePos.get(id)?.cy).filter((n): n is number => n !== undefined);
    if (pxs.length < 2 || cys.length === 0) continue;
    const cx = (Math.min(...pxs) + Math.max(...pxs)) / 2;
    const parentBottom = Math.max(...pys) + NODE_H / 2;
    const childTop = Math.min(...cys) - NODE_H / 2;
    const cy = (parentBottom + childTop) / 2;
    placedUnions.push({ key, parentIds: u.parentIds, childIds: u.childIds, cx, cy });
  }

  const edges: Edge[] = [];

  for (const [pid, kids] of soloChildren) {
    const p = nodePos.get(pid);
    if (!p) continue;
    for (const kid of kids) {
      const c = nodePos.get(kid);
      if (!c) continue;
      const midY = (p.cy + NODE_H / 2 + c.cy - NODE_H / 2) / 2;
      edges.push({ x1: p.cx, y1: p.cy + NODE_H / 2, x2: p.cx, y2: midY, childIds: [kid] });
      edges.push({ x1: p.cx, y1: midY, x2: c.cx, y2: midY, childIds: [kid] });
      edges.push({ x1: c.cx, y1: midY, x2: c.cx, y2: c.cy - NODE_H / 2, childIds: [kid] });
    }
  }

  for (const u of placedUnions) {
    const parents = u.parentIds.map(id => nodePos.get(id)).filter((p): p is { cx: number; cy: number } => !!p);
    if (parents.length < 2) continue;
    const minPx = Math.min(...parents.map(p => p.cx));
    const maxPx = Math.max(...parents.map(p => p.cx));
    const barY = u.cy;
    // Union parent bar + parent verticals are shared by all of the union's children.
    edges.push({ x1: minPx, y1: barY, x2: maxPx, y2: barY, childIds: [...u.childIds] });
    for (const p of parents) {
      edges.push({ x1: p.cx, y1: p.cy + NODE_H / 2, x2: p.cx, y2: barY, childIds: [...u.childIds] });
    }
    for (const cid of u.childIds) {
      const c = nodePos.get(cid);
      if (!c) continue;
      const midY = (barY + c.cy - NODE_H / 2) / 2;
      edges.push({ x1: u.cx, y1: barY, x2: u.cx, y2: midY, childIds: [cid] });
      edges.push({ x1: u.cx, y1: midY, x2: c.cx, y2: midY, childIds: [cid] });
      edges.push({ x1: c.cx, y1: midY, x2: c.cx, y2: c.cy - NODE_H / 2, childIds: [cid] });
    }
  }

  const nodes: PlacedNode[] = cultures.map(c => {
    const p = nodePos.get(c.id)!;
    return { id: c.id, name: c.name, cx: p.cx, cy: p.cy };
  });

  // Pull the forest flush left — barycenter packing only expands rightward.
  let minLeft = Infinity;
  for (const n of nodes) minLeft = Math.min(minLeft, n.cx - NODE_W / 2);
  for (const u of placedUnions) minLeft = Math.min(minLeft, u.cx - UNION_R);
  for (const e of edges) minLeft = Math.min(minLeft, e.x1, e.x2);
  const pull = Number.isFinite(minLeft) ? minLeft - PAD : 0;
  if (pull > 0) {
    for (const n of nodes) n.cx -= pull;
    for (const u of placedUnions) u.cx -= pull;
    for (const e of edges) { e.x1 -= pull; e.x2 -= pull; }
  }

  let maxX = PAD + NODE_W;
  let maxY = PAD + NODE_H;
  for (const n of nodes) {
    maxX = Math.max(maxX, n.cx + NODE_W / 2);
    maxY = Math.max(maxY, n.cy + NODE_H / 2);
  }
  for (const u of placedUnions) {
    maxX = Math.max(maxX, u.cx + UNION_R);
    maxY = Math.max(maxY, u.cy + UNION_R);
  }

  return {
    width: maxX + PAD,
    height: maxY + PAD,
    nodes,
    unions: placedUnions,
    edges,
  };
}

/**
 * Build a top-down genealogy layout.
 * Forests are packed left→right: connected trees by complexity (most complex first),
 * then isolated single-language families.
 */
export function layoutFamilyTree(cultures: Culture[]): Layout {
  if (cultures.length === 0) {
    return { width: PAD * 2, height: PAD * 2, nodes: [], unions: [], edges: [] };
  }

  const comps = connectedComponents(cultures);
  const trees = comps.filter(c => c.length > 1);
  const singles = comps.filter(c => c.length === 1);

  trees.sort((a, b) => {
    const d = forestComplexity(b) - forestComplexity(a);
    if (d !== 0) return d;
    const na = a.slice().sort((x, y) => x.name.localeCompare(y.name))[0]?.name ?? "";
    const nb = b.slice().sort((x, y) => x.name.localeCompare(y.name))[0]?.name ?? "";
    return na.localeCompare(nb);
  });
  singles.sort((a, b) => a[0].name.localeCompare(b[0].name));

  const ordered = [...trees, ...singles];

  let cursorX = 0;
  let height = PAD * 2;
  const merged: Layout = { width: 0, height: 0, nodes: [], unions: [], edges: [] };

  for (let i = 0; i < ordered.length; i++) {
    const local = layoutConnectedForest(ordered[i]);
    const localLeft = Math.min(
      ...local.nodes.map(n => n.cx - NODE_W / 2),
      ...(local.unions.length ? local.unions.map(u => u.cx - UNION_R) : [Infinity]),
      PAD,
    );
    // First forest keeps natural left padding; later forests start after a gap.
    const shift = i === 0 ? 0 : cursorX + FOREST_GAP - localLeft;
    const placed = offsetLayout(local, shift);

    merged.nodes.push(...placed.nodes);
    merged.unions.push(...placed.unions);
    merged.edges.push(...placed.edges);
    height = Math.max(height, placed.height);

    let right = 0;
    for (const n of placed.nodes) right = Math.max(right, n.cx + NODE_W / 2);
    for (const u of placed.unions) right = Math.max(right, u.cx + UNION_R);
    cursorX = Math.max(cursorX, right);
  }

  return {
    width: cursorX + PAD,
    height,
    nodes: merged.nodes,
    unions: merged.unions,
    edges: merged.edges,
  };
}

// ---------------------------------------------------------------- timeline
// Once any language has dates, the vertical axis is time: a language sits at the year it
// begins, and a bar runs down from it to the year it ends, or to the present.

const AXIS_W = 96;
const TIMELINE_H = 620;
/** Least distance between a language and one that comes from it. */
const LINEAGE_GAP = NODE_H + 40;

interface Band { label: string; top: number; bottom: number; }
interface Bar { id: string; x: number; top: number; bottom: number; }
export interface TimelineLayout extends Layout {
  bands: Band[];
  bars: Bar[];
  nowY: number;
  /** Where the undated families start, if there are any. */
  undatedX?: number;
}

/** The year each language is drawn at. Undated relatives of dated languages are fitted in
 *  next to their parents or children. */
function drawnYears(cultures: Culture[], world: World): Map<string, number> {
  const byId = new Map(cultures.map(c => [c.id, c]));
  const kids = (id: string) => cultures.filter(c => c.parentIds?.includes(id));
  const years = new Map(cultures.filter(c => c.period).map(c => [c.id, c.period!.from] as const));
  for (let settled = false; !settled;) {
    settled = true;
    for (const c of cultures) {
      if (years.has(c.id)) continue;
      const above = (c.parentIds ?? []).filter(id => byId.has(id)).map(id => years.get(id)).filter((y): y is number => y !== undefined);
      const below = kids(c.id).map(k => years.get(k.id)).filter((y): y is number => y !== undefined);
      if (!above.length && !below.length) continue;
      years.set(c.id, below.length ? Math.min(...below) - 1 : Math.min(world.now, Math.max(...above) + 1));
      settled = false;
    }
  }
  return years;
}

export function layoutTimeline(cultures: Culture[], world: World): TimelineLayout {
  const families = connectedComponents(cultures);
  const dated = families.filter(f => f.some(c => c.period)).sort((a, b) => forestComplexity(b) - forestComplexity(a));
  const undated = families.filter(f => !f.some(c => c.period)).flat();
  const shown = dated.flat();
  const byId = new Map(shown.map(c => [c.id, c]));
  const years = drawnYears(shown, world);
  const parentsOf = (c: Culture) => (c.parentIds ?? []).filter(id => byId.has(id));
  const endOf = (c: Culture) => c.period?.to ?? (c.period && (c.status ?? "living") === "living" ? world.now : years.get(c.id)!);

  // Years to pixels: evenly spaced, but stretched wherever a parent and child would touch.
  const first = Math.min(...years.values());
  const marks = [...new Set([...years.values(), ...shown.map(endOf), ...world.ages.map(a => a.from).filter(y => y > first && y < world.now), world.now])]
    .sort((a, b) => a - b);
  const perYear = TIMELINE_H / Math.max(1, marks[marks.length - 1] - first);
  const yAt = new Map<number, number>();
  marks.forEach((year, i) => {
    let y = i === 0 ? PAD + NODE_H / 2 : yAt.get(marks[i - 1])! + (year - marks[i - 1]) * perYear;
    for (const c of shown) {
      if (years.get(c.id) !== year) continue;
      for (const p of parentsOf(c)) if (years.get(p)! < year) y = Math.max(y, yAt.get(years.get(p)!)! + LINEAGE_GAP);
    }
    yAt.set(year, y);
  });

  // Columns: every line of descent gets its own, so nothing overlaps whatever its dates.
  // A language that outlives the start of its daughters keeps a column for itself.
  const homeKids = new Map<string, Culture[]>();
  for (const c of shown) {
    const home = parentsOf(c)[0];
    if (home) homeKids.set(home, [...(homeKids.get(home) ?? []), c]);
  }
  const cx = new Map<string, number>();
  let next = AXIS_W + PAD + NODE_W / 2;
  const place = (c: Culture): void => {
    const kids = (homeKids.get(c.id) ?? []).sort((a, b) => years.get(a.id)! - years.get(b.id)! || a.name.localeCompare(b.name));
    const outlives = kids.length > 0 && endOf(c) > Math.max(...kids.map(k => years.get(k.id)!));
    if (!kids.length || outlives) { cx.set(c.id, next); next += NODE_W + H_GAP; }
    kids.forEach(place);
    if (kids.length && !outlives) cx.set(c.id, (cx.get(kids[0].id)! + cx.get(kids[kids.length - 1].id)!) / 2);
  };
  for (const family of dated) {
    family.filter(c => parentsOf(c).length === 0).sort((a, b) => a.name.localeCompare(b.name)).forEach(place);
    next += FOREST_GAP - H_GAP;
  }

  const pos = (id: string) => ({ x: cx.get(id)!, y: yAt.get(years.get(id)!)! });
  const edges: Edge[] = [];
  const unions: PlacedUnion[] = [];
  for (const c of shown) {
    const parents = parentsOf(c);
    if (!parents.length) continue;
    const at = pos(c.id);
    // One parent's daughters share a crossbar just above the first of them.
    const siblings = parents.length > 1 ? [c] : (homeKids.get(parents[0]) ?? []).filter(k => parentsOf(k).length === 1);
    const bar = Math.min(...siblings.map(k => pos(k.id).y)) - NODE_H / 2 - (parents.length > 1 ? 14 : 10);
    for (const id of parents) {
      const p = pos(id);
      edges.push({ x1: p.x, y1: p.y + NODE_H / 2, x2: p.x, y2: bar, childIds: [c.id] });
      edges.push({ x1: p.x, y1: bar, x2: at.x, y2: bar, childIds: [c.id] });
    }
    edges.push({ x1: at.x, y1: bar, x2: at.x, y2: at.y - NODE_H / 2, childIds: [c.id] });
    if (parents.length > 1) unions.push({ key: c.id, parentIds: parents, childIds: [c.id], cx: at.x, cy: bar });
  }

  const bars: Bar[] = [];
  for (const c of shown) {
    const top = pos(c.id).y + NODE_H / 2, bottom = yAt.get(endOf(c))!;
    const kids = homeKids.get(c.id) ?? [];
    const clear = !kids.length || endOf(c) > Math.max(...kids.map(k => years.get(k.id)!));
    if (clear && bottom > top) bars.push({ id: c.id, x: cx.get(c.id)!, top, bottom });
  }

  const nowY = yAt.get(world.now)!;
  const starts = world.ages.filter(a => a.from < world.now).sort((a, b) => a.from - b.from);
  const bands = starts.map((a, i) => ({
    label: `${a.label}, from ${a.from}`,
    top: a.from <= first ? 0 : yAt.get(a.from)!,
    bottom: starts[i + 1] ? (starts[i + 1].from <= first ? 0 : yAt.get(starts[i + 1].from)!) : nowY,
  })).filter(b => b.bottom > b.top);

  const nodes = shown.map(c => ({ id: c.id, name: c.name, cx: pos(c.id).x, cy: pos(c.id).y }));
  const layout: TimelineLayout = {
    width: next - H_GAP, height: Math.max(nowY, ...nodes.map(n => n.cy)) + NODE_H / 2 + PAD * 2, nodes, unions, edges, bands, bars, nowY,
  };
  if (undated.length) {
    const side = offsetLayout(layoutFamilyTree(undated), layout.width);
    const down = 24; // room for the heading
    for (const n of side.nodes) layout.nodes.push({ ...n, cy: n.cy + down });
    for (const u of side.unions) layout.unions.push({ ...u, cy: u.cy + down });
    for (const e of side.edges) layout.edges.push({ ...e, y1: e.y1 + down, y2: e.y2 + down });
    layout.undatedX = layout.width;
    layout.width = side.width;
    layout.height = Math.max(layout.height, side.height + down);
  }
  return layout;
}

function renderTimelineBackdrop(canvas: HTMLElement, layout: TimelineLayout, world: World): void {
  const width = (layout.undatedX ?? layout.width) - PAD;
  layout.bands.forEach((b, i) => {
    const band = canvas.createDiv({ cls: "lf-tree-band" + (i % 2 ? " is-odd" : "") });
    band.style.top = `${b.top}px`;
    band.style.height = `${b.bottom - b.top}px`;
    band.style.width = `${width}px`;
    band.createSpan({ text: b.label, cls: "lf-tree-band-label" });
  });
  const now = canvas.createDiv({ cls: "lf-tree-now" });
  now.style.top = `${layout.nowY}px`;
  now.style.width = `${width}px`;
  now.createSpan({ text: `Now, ${world.now}`, cls: "lf-tree-band-label" });
  if (layout.undatedX !== undefined) {
    const heading = canvas.createDiv({ text: "No dates yet", cls: "lf-tree-undated" });
    heading.style.left = `${layout.undatedX + PAD}px`;
  }
}

/** Render the chart into `parent`. `onSelect(cultureId)` fires when a node is clicked. */
export function renderFamilyTreeView(
  parent: HTMLElement,
  cultures: Culture[],
  world: World,
  onSelect: (cultureId: string) => void,
): void {
  if (cultures.length === 0) {
    parent.createEl("p", {
      text: "No cultures yet — create one on the New or Seeded tab first.",
      cls: "lf-hint",
    });
    return;
  }

  const timeline = cultures.some(c => c.period) ? layoutTimeline(cultures, world) : null;
  const layout: Layout = timeline ?? layoutFamilyTree(cultures);
  const byId = new Map(cultures.map(c => [c.id, c]));
  const viewport = parent.createDiv({ cls: "lf-tree-viewport" });
  const canvas = viewport.createDiv({ cls: "lf-tree-canvas" });
  canvas.style.width = `${layout.width}px`;
  canvas.style.height = `${layout.height}px`;

  if (timeline) renderTimelineBackdrop(canvas, timeline, world);

  const svg = canvas.createSvg("svg", {
    cls: "lf-tree-edges",
    attr: {
      width: layout.width,
      height: layout.height,
      viewBox: `0 0 ${layout.width} ${layout.height}`,
    },
  });

  for (const b of timeline?.bars ?? []) {
    const status = byId.get(b.id)?.status ?? "living";
    svg.createSvg("line", { cls: ["lf-tree-life", `is-${status}`], attr: { x1: b.x, y1: b.top, x2: b.x, y2: b.bottom } });
  }

  const edgesByChild = new Map<string, SVGLineElement[]>();
  for (const e of layout.edges) {
    const line = svg.createSvg("line", {
      cls: "lf-tree-edge",
      attr: { x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2 },
    });
    for (const cid of e.childIds ?? []) {
      const list = edgesByChild.get(cid) ?? [];
      list.push(line);
      edgesByChild.set(cid, list);
    }
  }

  for (const u of layout.unions) {
    const mark = canvas.createDiv({ cls: "lf-tree-marriage", text: "⚭" });
    mark.style.left = `${u.cx - UNION_R}px`;
    mark.style.top = `${u.cy - UNION_R}px`;
    mark.setAttr("title", "Merged languages");
  }

  for (const n of layout.nodes) {
    const culture = byId.get(n.id);
    const node = canvas.createDiv({ cls: `lf-tree-chip is-${culture?.status ?? "living"}` });
    node.style.left = `${n.cx - NODE_W / 2}px`;
    node.style.top = `${n.cy - NODE_H / 2}px`;
    node.style.width = `${NODE_W}px`;
    node.style.height = `${NODE_H}px`;
    const when = culture ? periodText(culture, world) : "";
    node.setAttr("title", when ? `${n.name}: ${when}` : n.name);
    const label = node.createSpan({ text: n.name, cls: "lf-tree-chip-label" });
    if (culture?.period) node.createSpan({ text: String(culture.period.from), cls: "lf-tree-chip-year" });
    fitChipLabel(label, node);
    const parentLines = edgesByChild.get(n.id) ?? [];
    node.addEventListener("mouseenter", () => {
      for (const line of parentLines) {
        line.classList.add("is-highlighted");
        svg.appendChild(line); // raise above other (non-hovered) lines
      }
    });
    node.addEventListener("mouseleave", () => {
      for (const line of parentLines) line.classList.remove("is-highlighted");
    });
    node.onclick = () => onSelect(n.id);
  }
}

/** Shrink label font until the name fits inside the chip (or hits a floor). */
function fitChipLabel(label: HTMLElement, chip: HTMLElement, maxPx = 13, minPx = 7) {
  let size = maxPx;
  label.style.fontSize = `${size}px`;
  // clientWidth is available after the chip has fixed width in the layout.
  while (size > minPx && label.scrollWidth > chip.clientWidth - 16) {
    size -= 0.5;
    label.style.fontSize = `${size}px`;
  }
}
