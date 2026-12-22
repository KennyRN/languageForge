// src/data.ts is a port of the validated JSON in /data. Nothing regenerates it automatically,
// so this test is the guard: if the two ever disagree, it fails and names the table.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PHONETIC_PACKS, SEMANTIC_PACKS, DRIFT_PACKS, NAMING_TRADITIONS } from "../src/core";
import { readJson } from "./helpers";

const plain = (x: unknown): unknown => JSON.parse(JSON.stringify(x));

test("PHONETIC_PACKS matches starter-packs-v2.json", () => {
  const json = readJson("data/starter-packs-v2.json").phonetic_element_packs;
  assert.deepEqual(Object.keys(PHONETIC_PACKS).sort(), Object.keys(json).sort());
  for (const mood of Object.keys(json)) {
    const { start, middle, end } = json[mood];
    assert.deepEqual(plain(PHONETIC_PACKS[mood]), { start, middle, end }, mood);
  }
});

test("SEMANTIC_PACKS matches concept-packs.json", () => {
  const json = readJson("data/concept-packs.json").concept_packs;
  assert.deepEqual(Object.keys(SEMANTIC_PACKS).sort(), Object.keys(json).sort());
  for (const pack of Object.keys(json)) {
    assert.deepEqual(plain(SEMANTIC_PACKS[pack]), { additive: json[pack].additive, concepts: json[pack].concepts }, pack);
  }
});

test("DRIFT_PACKS matches drift-packs.json", () => {
  assert.deepEqual(plain(DRIFT_PACKS), readJson("data/drift-packs.json").drift_packs);
});

test("NAMING_TRADITIONS matches naming-traditions.json", () => {
  assert.deepEqual(plain(NAMING_TRADITIONS), readJson("data/naming-traditions.json").traditions);
});
