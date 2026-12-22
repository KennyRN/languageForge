# languageForge — Obsidian plugin
a (pre-release) name generator by volcanicMole

I've created another name generator, but as this one is based off conlang rather than Markov Magic I've decided to call it languageForge!

Well, that's the base of this plugin, creating a basic conlang and then create names from it. What's more, each name comes with pronuciation guides and meanings.

This being a plugin, and one which I can play with, I decided to go just *a bit* further. So you can create a family tree of languages! So you can evolve languages across generations, inter-mix languages, make some languages dialects and some languages whole new languages.

## Installation

Requires **Obsidian 1.13.0 or newer**.

languageForge is still in pre-release, so it isn't in the Community Plugins browser yet. There are two ways to install it in the meantime:

**Via BRAT (recommended for pre-release)**
1. Install the **BRAT** plugin from Obsidian's Community Plugins browser and enable it.
2. In BRAT's settings, choose **Add beta plugin**.
3. Enter `KennyRN/languageForge` and confirm. BRAT will install it and keep it updated as new pre-release builds land.
4. Enable **languageForge** under Settings → Community plugins.

**Manual install**
1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/KennyRN/languageForge/releases).
2. Create the folder `<your vault>/.obsidian/plugins/languageforge/` and drop the three files into it.
3. Reload Obsidian (or toggle Community plugins off and on), then enable **languageForge** under Settings → Community plugins.

Once it's accepted into the Community Plugins directory you'll be able to search for it there directly.

## Usage

**Quick start**
1. Run **Create a language** from the command palette (Ctrl/Cmd-P), or click the **Languages** ribbon icon and use the **+**. languageForge builds you a small conlang from a mood and register you choose.
2. Run **Generate names** (or click the **Generate** / sparkles ribbon icon), pick your language and a category — people, houses, places, titles — and you get a batch of names, each with a pronunciation guide and meaning.
3. Insert the names into your current note, or run **Save a culture card as a note** to write a full language page (with glossary) into your vault.

**Ribbon icons**

There's two icons for this plugin (but it's still in pre-release so it might drop down to one).

- **Generate:** open the name generator.
- **Languages:** (tree icon) visual family tree of your languages; click a language to generate names for it, or use the + icon to create or evolve languages.

**Commands** (open the command palette and search "languageForge")

- **Create a language** / **Create a culture** — start a new conlang.
- **Create a culture from names you already have** — reverse-seed a language from example names.
- **Generate names** — open the generator for an existing language.
- **Import names into a language** — add your own names into a language.
- **Derive a descendant language** — open the Child tab: age one language into a descendant, blend two or more into a new mixed language, or link two with loanwords.
- **Give a language an ancestor** — work backwards from a language you already have to an older one it could have come from.
- **Age a language in place** — preview archaic vs worn-modern forms of a language, and keep the result as a later stage if you like it.
- **Connect two languages via contact** — model loanwords between languages.
- **View language family tree** — open the visual tree.
- **Edit languages** — rename, date, adjust, or delete languages.
- **Save a culture card as a note** — write a language page (and glossary) to your vault.

**Evolving languages**

From the family tree you can grow a language into descendants, age one in place, mix dialects, and connect languages so they trade loanwords — building up a whole related family over time.

The **Child** tab has three modes:

- **Language aging:** one parent drifts into a new descendant. You can stack two sound-change packs. The form tells you what share of the parent's words would change, and suggests a pack to start from.
- **Language blending:** two or more parents fuse into one new mixed language.
- **Language intermixing:** a donor lends loanwords to a borrower; no new language is made.

Sound change is regular: when a language turns *k* into *h*, it does so in every word, which is what makes related languages look related. A few words (about 3%) hold out and keep their old form, and are marked irregular. The language page lists the sound changes in order, and the glossary shows each word's history back to its oldest ancestor.

Each sound-change pack unfolds in three waves (early, middle, late). A descendant carries on from where its parent's line had got to, so a long family keeps changing instead of repeating itself. Languages whose words wear down also drift from an ancient feel towards a modern one, with shorter names.

**Time and history**

The **History** tab builds a whole family in one go. Pick a proto-language, say when it was spoken, how many of its descendants are living today and how many lines died out, and it proposes a dated tree: groups that split, languages that pass through *Old* and *Middle* stages, and branches that end. You can change any name, date, pace or sound-change pack before you create it.

Your world has a current year and named ages (Ancient, Old, Middle and Modern to begin with), which you can set on the History tab or in the settings. Years before zero are negative. Between two dated languages, the years decide how far the words drift. Dates are optional: use **Dates** on the Edit tab to add them to a language you already have.

A **branch** splits off and leaves its parent alone. A **later stage** is the same language some centuries on, so the earlier one stops being spoken. Once any language has dates, the family tree becomes a timeline, with dead languages dimmed.

**Ancestors for languages you already have**

**Add ancestor** on the Edit tab works backwards. It looks at a language's own words, finds sound changes they could have been through, and undoes them, so *krodko* might turn out to come from an older *krodkoi*. Your language keeps every word it has. A sound-change pack that its words rule out is reported rather than forced, and the few words that don't fit are marked irregular. You can then branch sister languages off the ancestor. Deleting the ancestor leaves your language as it was before.

**Naming traditions**

A language can follow one of nine naming traditions (Old Norse, Anglo-Saxon, Roman, Greek, Gaelic, Welsh, Slavic, Puritan English, Finnic). Pick one when you create the language, or later under **Edit → Classes**. People, places and houses then come out in that tradition's shapes: two-part given names, patronymics, epithets, and place-name endings. Titles and your own custom classes keep using the plain generator.

**Place types**

Once a language has an ancestor or a naming tradition, the generator offers four kinds of place: settlements, kingdoms, continents, and natural features. The older kinds reach back into the family tree, so a river can keep its name from the mother tongue while the town beside it is named in the daughter.

**Settings** (Settings → languageForge)

- **Folder for language pages** — where saved language notes live (default `LanguageForge`).
- **Names per batch** — how many names each generation produces.
- **Show pronunciation hints** — toggle the say-it-like respellings under each name.
- **Insert format** — whether names are written as a bulleted list with details or a plain comma-separated line.

## Development

- `npm run check` — data validators, type-check, lint and the test suite. Run it before every commit.
- `npm test` — the tests alone.
- `npm run build` — the Obsidian plugin bundle (`main.js`).
- `npm run build:core` — the host-neutral engine as an ES module (`dist/languageforge-core.mjs`, with type declarations), for use outside Obsidian, for example in a Tauri app.

The engine (`src/engine.ts`, `src/data.ts`, exported through `src/core.ts`) has no dependency on Obsidian. `src/main.ts` is the Obsidian layer over it.

## What's under the hood (kept from the ai coder as it knows what it's talking about)

- All names pass Step 6 readability gates (joinery, echo, throwaway-U, connotation, per-culture registry).
- Word forms are minted once and stay stable for that culture.
- Drift packs, place strata, naming traditions, titles, and etymological vs phonetic spelling are all wired into generation.
- Data lives in `/data` JSON (validated by `/tools`). Edit JSON, validate, regenerate `src/data.ts` — never hand-edit the TS port.
