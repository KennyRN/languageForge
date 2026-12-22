import { readFileSync } from "node:fs";
import { join } from "node:path";
import { seedCulture, Culture, Mood } from "../src/core";

export const ROOT = process.cwd();
export const read = (rel: string): string => readFileSync(join(ROOT, rel), "utf8");
export const readJson = (rel: string): any => JSON.parse(read(rel));

export const MOODS: Mood[] = ["harsh", "soft", "bright", "grand", "exotic"];

/** deriveCulture / mergeCultures stamp Date.now() into the child's seed, so tests pin the
 *  clock to make every run identical. */
export function pinClock(): void {
  let tick = 1_000;
  Date.now = () => (tick += 7919);
}

export function proto(mood: Mood, seed = `test-${mood}`, familiarity: "familiar" | "alien" = "familiar"): Culture {
  return seedCulture({ name: "Proto", mood, register: "balanced", familiarity, environment: "forest", packs: [], seed });
}

export function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

export const changedShare = (a: Culture, b: Culture): number =>
  b.roots.filter((r, i) => r.form.toLowerCase() !== a.roots[i].form.toLowerCase()).length / b.roots.length;
