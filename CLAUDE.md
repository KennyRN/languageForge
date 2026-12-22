# languageForge — project context for Claude Code

A conlang and name-generation engine (TypeScript, esbuild) with two hosts: an Obsidian plugin
today, and a Tauri app (storyForge plugin and/or standalone shell) to come.

## Layout: one core, thin hosts
- `src/core.ts` is the host-neutral public surface. It re-exports `src/engine.ts`,
  `src/history.ts` (time and the history builder) and `src/data.ts`. These four files must never import Obsidian, touch the DOM, or use Node APIs
  (`tests/hosts.test.ts` enforces this). `npm run build:core` bundles them to
  `dist/languageforge-core.mjs` plus type declarations.
- `src/main.ts` and `src/familyTreeView.ts` are the Obsidian host: UI, persistence
  (`plugin.data`), and vault notes. A second host re-implements only those three things.
- New behaviour goes in the core. A host should hold no naming or language logic.

## Golden rules
- JSON data files in /data are the source of truth. Never hand-edit /src/data.ts —
  regenerate it from JSON and re-run the matching validator in /tools.
- Every validator must pass before a change is done. A FAIL blocks the build.
- Names are written in the 26 Latin letters only. No diacritics, no gratuitous apostrophes.
- A language's identity is its `id` (seed). `name` is display-only. The family tree
  links by `parentIds`. Do not key data or logic off `name`.
- All generated names pass the Step 6 readability gates (joinery, echo, throwaway-U,
  connotation, per-culture registry).
- `npm run check` (validators, tsc, eslint, tests) must pass before a change is done.
- Every exported engine function is either called from the UI or listed with a reason in
  `ENGINE_ONLY` in `tests/hosts.test.ts`. "Built in the engine, never wired to the UI" has
  happened repeatedly here; that test is the guard. Do not silence it by adding to the list
  without a real reason.
- `src/data.ts` is checked against the JSON by `tests/data-parity.test.ts`. Edit the JSON,
  mirror the edit in `data.ts`, run the validator and the tests.

## Where things live
- /docs/reconciliation.md — how the current build diverged from the design; start here.
  Gives a precise, dependency-ordered gap list (Gap 1: drift-pack library, Gap 2: structure/
  intensity split, Gap 3: contact graph, Gap 4: place strata, Gap 5: titles, Gap 6: spelling
  toggle). Gap 1 must be fixed before Gaps 2–4 are buildable — follow its sequence.
- /docs/naming-system-framework.md — the master design.
- /docs/spec-*.md — feature specs (language page, name classes, meaningful names, traditions).
- /docs/gate-refinements.md — accepted amendments to the Step 6 gates.
- /data + /tools — validated data and its validators: starter-packs-v2.json (phonetic
  elements), concept-packs.json (tagged semantic concepts), drift-packs.json (sound-change
  rule packs), naming-traditions.json (content+structure presets), each paired with its
  /tools validator. Run `npm run validate` to check all four.

## Roadmap
The language-history roadmap (regular sound change, deeper drift packs, time and stages,
proto-lexicon, etymologies, dated contact) is Phases 0 to 6. Phase 0 wired the dead
UI and added the core build and the test suite. Phase 1 made sound change
regular. Phase 2 rebuilt the drift packs as waves. Phase 3 (this state) added years, stages and the history builder. `tests/drift-budget.test.ts`
holds the acceptance tests for both. `tests/history.test.ts` covers Phase 3. Ancestors for
existing languages followed as their own step (`tests/ancestor.test.ts`). Next: Phase 4 (proto-lexicon).

## Current status (read before assuming a spec is implemented)
- **UI wiring, as of Phase 0 (December 2026).** Earlier notes in this file claimed traditions
  and merging were wired into the UI when they were not. The true state now:
  - `mergeCultures` is reached from the Child tab's "Language blending" mode
    (`renderChildBlend`).
  - `Culture.traditionId` selects a naming tradition (New/Seeded traits; Edit -> Classes for
    existing languages). `runHubBatch` routes gender classes, places and houses through
    `generateTraditionBatch`; titles and custom classes stay on `generateBatch`. Concepts a
    tradition mints are persisted (`withMintPersist`).
  - All four place types are offered once a language has a parent or a tradition
    (`hubSelectorsFor`); a lone plain language shows a single "places" entry.
  - `FamilyTreeModal` re-renders on `plugin.onDataChanged`.
  - Two-root names survive the gate: `gateName` takes an explicit `rootCount`, and
    `assembleMeaning` clips compound stems and applies haplology at the seam.
- **Sound change, as of Phase 1.** This supersedes the "intensity" wording in older docs.
  - `resolveSoundChanges` decides once per derivation which rules happen and freezes them on
    the daughter as `Culture.soundChanges`. `DRIFT_PRESETS` is how much of a
    wave the derivation goes through; it is never a per-word chance.
  - `evolveWord(form, changes)` is pure and regular. Roots, elements and class endings all go
    through it. Elements are fragments, so word-edge rules respect the slot (`SLOT_EDGES`).
  - `repairWord` tidies after each rule, so packs carry no tidy-up rules. It is mirrored by
    `_repair` in `tools/drift_validator.py`; change both together.
  - About 3% of affected roots (`IRREGULAR_RATE`) keep the old form and carry
    `Root.irregular`. An unflagged irregularity is a bug.
  - `Root.etyma` points to the parent word(s). `traceWord` follows it. Never match words
    across languages by `meaning` alone.
  - Outcomes depend on parent id, packs and level only (`recipeKey`): no clock, no name.
    Two daughters by the same recipe share their words, and the UI says so.
  - The next release is v2; compatibility with data saved by 0.8.x is not a goal.
- **Drift packs, as of Phase 2.**
  - A descent pack is `waves`: early, middle, late. `Culture.driftProgress` counts the rules a
    line has been through per pack, so the next derivation carries on and then cycles. A wave
    that touches under 15% of the vocabulary runs on into the next.
  - Rules can use sound classes (`V C T D F Z N R`), `before`/`after` contexts, digits for
    metathesis, and real stress. Digraphs are single sounds. The syntax is documented in
    `drift-packs.json` `_meta`. `drift_validator.py` mirrors the rule engine, and
    `tests/drift-waves.test.ts` checks the two agree word for word.
  - `forecastDrift` says what share of words a pack would change; `suggestDriftPack` picks the
    default from that. There is no mood-to-pack map any more.
  - `Culture.wear` tracks syllables lost since the proto-language. Each half syllable moves the
    register a step towards modern and shortens `syllableRange`.
- **Time, as of Phase 3.** Kenny chose years, with named ages as labels.
  - `plugin.data.world` holds the current year and the ages. `Culture.period` is optional: a
    language's words are its words as they stood at `period.from`; no `to` means still in use.
    Undated languages still work and still use drift levels.
  - Between dated languages the years set the drift (`driftFor`: one wave per
    `YEARS_PER_WAVE`, times the pace). `DriftAmount` is a level or a number of waves.
  - `Culture.relation`: a `stage` is the same language later and ends its parent
    (`closeForStage`, only when accepted); a `branch` leaves the parent alone.
  - `proposeHistory` makes an editable `HistoryPlan`, `checkPlan` says what is wrong with it,
    `buildHistory` turns it into languages. Ids come from the plan's seed and node key, so
    editing one language leaves the others' words exactly as they were.
  - `layoutTimeline` draws the family tree with years on the vertical axis once anything has
    dates. Changing dates never changes existing words.
- **Ancestors, worked out backwards.** `deriveAncestor` (engine) and `addAncestor` (history).
  - `undoRule` proposes older forms and keeps one only if the rule run forwards gives the
    later form back exactly, and it is no harder to say (`awkwardness`). A rule that more than
    `MAX_CONTRADICTED` of the words argue against is left out of the history.
  - The existing language keeps its id, words, elements and classes. It gains `parentIds`,
    `soundChanges` and etyma; misfits get `Root.irregular`. Borrowed roots are left out.
  - `Culture.reconstructedFrom` marks the ancestor. Deleting it must never delete the
    language it came from (`withDescendants`), and puts that language back as it was.
- **Testing against real Obsidian.** The Linux build runs headless under `xvfb-run` with
  `--remote-debugging-port`, and Playwright can drive it with `connectOverCDP`. It catches
  what `tests/stubs/obsidian.ts` cannot; when it does, make the stub as strict.
- **Known limits, deliberately left for later phases:** the erosion packs do run dry on some
  vocabularies after three to five full-strength uses, and Germanic hardening after two on
  soft ones (the forecast shows it); long erosion
  creates homophones, which nothing resolves until Phase 5; contact is undated; roots are
  name-shaped.
- **All 6 reconciliation.md gaps are done**, and `naming-traditions.json` is wired into real
  generation — the naming system is feature-complete relative to the reconciliation doc.
  - Gap 1 (drift-pack library): `deriveCulture`/`mergeCultures` take `driftPackIds` and apply
    `DRIFT_PACKS` (ported from `drift-packs.json`) as ordered rule packs, not the old
    unordered `SOUND_CHANGE_RULES`.
  - Gap 2 (structure/intensity split): `Culture.driftMode` (`family`/`family-contact`)
    formalizes what `deriveCulture`/`mergeCultures` already did; `ageCulture` is the Level-1
    "single language, aged" operation (`AgeCultureModal`, command `age-culture`) — read-only,
    no lineage node, never mutates a culture's stably-minted `roots`/`elements`.
  - Gap 3 (directed contact graph): `ContactEdge` (`donorId`→`borrowerId`, `contactType`,
    `strength`, `domains`) lives in `plugin.data.contactEdges`. `previewContactEdge` biases
    borrowing toward a domain's tags (via `CONTACT_DOMAIN_TAGS`), reshapes via the
    `prestige_exonym` pack, filters through the borrower's `legalOnset`. Preview-only by
    default; `acceptLoanedRoots` is the one explicit, user-consented mutation that saves
    loanwords into a culture (`ContactEdgeModal`, command `create-contact-edge`).
    `mergeCultures` stays symmetric, labeled `family-contact` as an interim implementation —
    not the directional model.
  - Gap 4 (place strata): `PlaceType` (`continent`/`kingdom`/`settlement`/`feature`) each has
    a default `PLACE_TYPE_DRIFT_DEPTH`; `resolvePlaceSourceCulture` walks a culture's
    `parentIds` chain that many hops (oldest/least-drifted parent at each fork) so a
    `feature` can draw on an ancestral tongue. Wired into `GenerateModal`'s place-type
    dropdown; substrate loanwords accepted via Gap 3 become ordinary roots, so they're
    automatically eligible once an ancestor is resolved — the two gaps compose with no
    extra glue code.
  - Gap 5 (titles): `Category` gained `"title"`, treated like `"house"` in `assemble`'s
    middle-slot logic (formal/institutional per the framework). `naming-traditions.json`
    defines no title patterns, so titles never route through tradition generation regardless
    of tradition selection — always the plain phonetic path.
  - Gap 6 (spelling mode): `SpellingMode` (`"etymological"|"phonetic"`, default phonetic) is
    consumed by the shared `evolveRoots` helper wherever a `Root`'s form gets drifted
    (`deriveCulture`, `mergeCultures`, `ageCulture`) — `"etymological"` skips drifting any
    root whose `origin` is machine-marked as a blend (`"a+b"`, from `mergeCultures`), so the
    compound stays legible; `"phonetic"` drifts everything. Exposed as a "Spelling" dropdown
    on `DeriveCultureModal`/`AgeCultureModal`.
  - **`naming-traditions.json` is now wired into real generation.** `SEMANTIC_PACKS`
    (`data.ts`) was migrated from plain concept strings to the tagged `{concept, tags}` shape
    `concept-packs.json` already had — `Root` carries `tags: string[]` and an optional
    `loanOrigin`. `policyPool`/`resolveTokens` (faithful ports of
    `naming_traditions_validator.py`'s `resolve`/`policy_pool`) resolve a tradition's
    `contentPolicy` against real culture concepts; `ensureConceptsMinted` mints any concept a
    tradition references that a culture hasn't minted yet (additive, respects stable-minting).
    `buildTraditionPersonal`/`Place`/`House` + `generateTraditionBatch` build real names using
    a tradition's patterns (dithematic/theophoric/single/epithet, patronymic/clan/occupational/
    locative house forms, toponymic generics) — `formOf` replaces the validator's placeholder
    `W(concept)` with real minted forms. Reached from the UI through `Culture.traditionId`
    (see "UI wiring" above); tradition generation has its own internal pattern-type
    selection, so the sound/meaning mode does not apply to it. `gateName` is applied only to the single fused head-word of a
    tradition-built name (its syllable/echo checks are tuned for one word); surname/epithet
    additions are still built from real minted forms but not independently re-gated.
- All data files validate clean via `npm run validate`. The `NAMING_TRADITIONS` port was
  structurally diffed against `naming-traditions.json` (exact match, same technique as
  `DRIFT_PACKS`/`SEMANTIC_PACKS`). A standalone esbuild-compiled harness exercised
  `generateTraditionBatch` for all 9 traditions × personal(both genders)/place(settlement+
  feature)/house — every batch produced full, well-formed output (patronymic/clan/theophoric/
  occupational particles all rendering correctly); the title category's plain-assemble path
  was confirmed working independently.
- Smoke-tested in Obsidian 1.15.1 (Linux, throwaway vault, December 2026), desktop and
  emulated phone. Not yet tried on a real iPhone or in an existing vault.

## Build
- npm install
- npm run check      (validators, type-check, lint, tests)
- npm run build      (Obsidian bundle -> main.js)
- npm run build:core (host-neutral ES module -> dist/)
