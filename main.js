"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => LanguageForgePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

// src/data.ts
var PHONETIC_PACKS = {
  "harsh": {
    "start": [
      "Ka",
      "Kro",
      "Gra",
      "Dru",
      "Gro",
      "Bra",
      "Dra",
      "Gru",
      "Kae",
      "Tro",
      "Skra",
      "Vra",
      "Zar",
      "Kor",
      "Dro"
    ],
    "middle": [
      "kta",
      "gda",
      "rka",
      "tro",
      "dra",
      "gna",
      "kra",
      "rna",
      "gto",
      "dko",
      "kar",
      "gorn"
    ],
    "end": [
      "-kar",
      "-gorn",
      "-drak",
      "-tuk",
      "-gath",
      "-korr",
      "-dun",
      "-grim",
      "-tak",
      "-druk",
      "-gnar",
      "-krag"
    ]
  },
  "soft": {
    "start": [
      "Ae",
      "Ela",
      "Mae",
      "Li",
      "Na",
      "Lae",
      "Elo",
      "Ali",
      "Nae",
      "Ona",
      "Ila",
      "Elya",
      "Oli",
      "Ma"
    ],
    "middle": [
      "lia",
      "mena",
      "noli",
      "lela",
      "ria",
      "lae",
      "moa",
      "nia",
      "lena",
      "mira",
      "lor",
      "nan"
    ],
    "end": [
      "-lian",
      "-mel",
      "-nor",
      "-lia",
      "-wen",
      "-mor",
      "-riel",
      "-len",
      "-nal",
      "-mira",
      "-lyn",
      "-nel"
    ]
  },
  "bright": {
    "start": [
      "Si",
      "Se",
      "Sha",
      "Isi",
      "Esi",
      "Sei",
      "Ti",
      "Zi",
      "Shi",
      "Sae",
      "Ise",
      "Eshi",
      "Asi"
    ],
    "middle": [
      "sil",
      "sisha",
      "sesi",
      "sita",
      "sia",
      "sse",
      "shi",
      "ssi",
      "siti",
      "sesha",
      "ser",
      "sin"
    ],
    "end": [
      "-sil",
      "-shen",
      "-tis",
      "-kis",
      "-sith",
      "-lish",
      "-sen",
      "-riss",
      "-shil",
      "-kit",
      "-sis",
      "-cen"
    ]
  },
  "grand": {
    "start": [
      "A",
      "O",
      "Aro",
      "Ola",
      "Ora",
      "Alo",
      "Amo",
      "Ono",
      "Ava",
      "Oro",
      "Aldo",
      "Auro",
      "Orda"
    ],
    "middle": [
      "nala",
      "moro",
      "nama",
      "dano",
      "dona",
      "mora",
      "lova",
      "noma",
      "daro",
      "nola",
      "mor",
      "lon"
    ],
    "end": [
      "-don",
      "-mor",
      "-thal",
      "-gorn",
      "-noth",
      "-dor",
      "-mon",
      "-rath",
      "-bal",
      "-moran",
      "-domos",
      "-daion"
    ]
  },
  "exotic": {
    "start": [
      "Zae",
      "Roi",
      "Eu",
      "Nae",
      "Voi",
      "Jae",
      "Kai",
      "Ai",
      "Qua",
      "Tsa",
      "Vae",
      "Zoi",
      "Nei"
    ],
    "middle": [
      "vaeda",
      "noira",
      "leuna",
      "naixa",
      "doela",
      "naewa",
      "luina",
      "noena",
      "vaeno",
      "neir"
    ],
    "end": [
      "-vaeth",
      "-doir",
      "-neun",
      "-nael",
      "-raen",
      "-luin",
      "-noen",
      "-zyth",
      "-vaal",
      "-teir",
      "-naum"
    ]
  }
};
var SEMANTIC_PACKS = {
  "core": {
    "additive": false,
    "concepts": [
      { "concept": "strong", "tags": ["strength", "virtue"] },
      { "concept": "wise", "tags": ["wisdom", "virtue"] },
      { "concept": "noble", "tags": ["rank", "virtue"] },
      { "concept": "fair", "tags": ["beauty", "virtue"] },
      { "concept": "bright", "tags": ["light", "virtue"] },
      { "concept": "swift", "tags": ["virtue"] },
      { "concept": "brave", "tags": ["courage", "virtue"] },
      { "concept": "true", "tags": ["virtue"] },
      { "concept": "free", "tags": ["virtue"] },
      { "concept": "high", "tags": ["rank"] },
      { "concept": "old", "tags": ["age"] },
      { "concept": "young", "tags": ["age"] },
      { "concept": "great", "tags": ["virtue", "rank"] },
      { "concept": "fierce", "tags": ["courage", "war"] },
      { "concept": "gentle", "tags": ["virtue"] },
      { "concept": "proud", "tags": ["virtue"] },
      { "concept": "bold", "tags": ["courage", "virtue"] },
      { "concept": "pure", "tags": ["virtue", "sacred"] },
      { "concept": "dark", "tags": ["dark"] },
      { "concept": "light", "tags": ["light"] },
      { "concept": "man", "tags": ["kin"] },
      { "concept": "woman", "tags": ["kin"] },
      { "concept": "child", "tags": ["kin"] },
      { "concept": "son", "tags": ["kin"] },
      { "concept": "daughter", "tags": ["kin"] },
      { "concept": "born-of", "tags": ["kin"] },
      { "concept": "kin", "tags": ["kin"] },
      { "concept": "elder", "tags": ["kin", "rank", "age"] },
      { "concept": "chief", "tags": ["rank"] },
      { "concept": "lord", "tags": ["rank"] },
      { "concept": "lady", "tags": ["rank"] },
      { "concept": "guardian", "tags": ["rank", "war"] },
      { "concept": "gift", "tags": ["fortune"] },
      { "concept": "hope", "tags": ["joy", "virtue"] },
      { "concept": "joy", "tags": ["joy"] },
      { "concept": "fortune", "tags": ["fortune"] },
      { "concept": "blessed", "tags": ["sacred", "fortune"] },
      { "concept": "beloved", "tags": ["kin", "virtue"] },
      { "concept": "honoured", "tags": ["rank", "virtue"] },
      { "concept": "far-seeing", "tags": ["wisdom"] },
      { "concept": "stone", "tags": ["stone", "earth"] },
      { "concept": "river", "tags": ["river", "water"] },
      { "concept": "hill", "tags": ["earth", "mountain", "place"] },
      { "concept": "star", "tags": ["celestial"] },
      { "concept": "sun", "tags": ["celestial", "light"] },
      { "concept": "moon", "tags": ["celestial"] },
      { "concept": "sky", "tags": ["sky"] },
      { "concept": "flame", "tags": ["fire"] },
      { "concept": "wind", "tags": ["weather", "sky"] },
      { "concept": "dawn", "tags": ["light", "celestial"] },
      { "concept": "wolf", "tags": ["beast", "wild"] },
      { "concept": "hawk", "tags": ["bird", "wild"] },
      { "concept": "bear", "tags": ["beast", "wild", "strength"] },
      { "concept": "stag", "tags": ["beast", "wild"] },
      { "concept": "raven", "tags": ["bird", "wild", "dark"] },
      { "concept": "lion", "tags": ["beast", "strength"] },
      { "concept": "serpent", "tags": ["serpent", "wild"] },
      { "concept": "eagle", "tags": ["bird", "wild"] },
      { "concept": "horse", "tags": ["beast"] },
      { "concept": "hound", "tags": ["beast"] },
      { "concept": "iron", "tags": ["metal", "war"] },
      { "concept": "gold", "tags": ["metal", "wealth"] },
      { "concept": "silver", "tags": ["metal", "wealth"] },
      { "concept": "oak", "tags": ["tree", "flora"] },
      { "concept": "ash-tree", "tags": ["tree", "flora"] },
      { "concept": "thorn", "tags": ["flora", "wild"] },
      { "concept": "shield", "tags": ["weapon", "war"] },
      { "concept": "spear", "tags": ["weapon", "war"] },
      { "concept": "crown", "tags": ["rank"] },
      { "concept": "oath", "tags": ["sacred", "virtue"] },
      { "concept": "beauty", "tags": ["beauty"] },
      { "concept": "grace", "tags": ["beauty", "virtue"] },
      { "concept": "waterfall", "tags": ["water", "river", "place"] },
      { "concept": "bird", "tags": ["bird"] },
      { "concept": "blossom", "tags": ["flower", "flora"] },
      { "concept": "rose", "tags": ["flower", "flora"] },
      { "concept": "song", "tags": ["sound"] },
      { "concept": "mist", "tags": ["weather", "water"] },
      { "concept": "glory", "tags": ["virtue", "rank"] },
      { "concept": "lily", "tags": ["flower", "flora"] },
      { "concept": "iris", "tags": ["flower", "flora"] },
      { "concept": "violet", "tags": ["flower", "flora"] },
      { "concept": "petal", "tags": ["flower", "flora"] },
      { "concept": "bloom", "tags": ["flower", "flora"] },
      { "concept": "heather", "tags": ["flower", "flora", "herb"] },
      { "concept": "jasmine", "tags": ["flower", "flora"] },
      { "concept": "home", "tags": ["home", "hearth"] },
      { "concept": "cradle", "tags": ["kin", "hearth", "home"] },
      { "concept": "victory", "tags": ["war", "fortune"] },
      { "concept": "tide", "tags": ["sea", "water"] },
      { "concept": "ember", "tags": ["fire"] },
      { "concept": "echo", "tags": ["sound"] }
    ]
  },
  "warrior": {
    "additive": true,
    "concepts": [
      { "concept": "sword", "tags": ["weapon", "war"] },
      { "concept": "blade", "tags": ["weapon", "war"] },
      { "concept": "axe", "tags": ["weapon", "war"] },
      { "concept": "spear", "tags": ["weapon", "war"] },
      { "concept": "shield", "tags": ["weapon", "war"] },
      { "concept": "war", "tags": ["war"] },
      { "concept": "battle", "tags": ["war"] },
      { "concept": "valour", "tags": ["courage", "war", "virtue"] },
      { "concept": "victory", "tags": ["war", "fortune"] },
      { "concept": "conquest", "tags": ["war"] },
      { "concept": "blood", "tags": ["war", "death"] },
      { "concept": "fury", "tags": ["war"] },
      { "concept": "wrath", "tags": ["war"] },
      { "concept": "iron", "tags": ["metal", "war"] },
      { "concept": "steel", "tags": ["metal", "war"] },
      { "concept": "banner", "tags": ["war", "rank"] },
      { "concept": "fortress", "tags": ["war", "settlement", "place"] },
      { "concept": "strike", "tags": ["war"] },
      { "concept": "wound", "tags": ["war", "death"] },
      { "concept": "vengeance", "tags": ["war", "death"] },
      { "concept": "guard", "tags": ["war", "rank"] },
      { "concept": "warband", "tags": ["war", "kin"] },
      { "concept": "champion", "tags": ["war", "rank"] },
      { "concept": "scar", "tags": ["war"] },
      { "concept": "siege", "tags": ["war"] },
      { "concept": "rally", "tags": ["war"] },
      { "concept": "onslaught", "tags": ["war"] },
      { "concept": "bane", "tags": ["war", "death"] },
      { "concept": "unbroken", "tags": ["war", "virtue"] },
      { "concept": "deathless", "tags": ["death", "war"] }
    ]
  },
  "seafaring": {
    "additive": true,
    "concepts": [
      { "concept": "sea", "tags": ["sea", "water"] },
      { "concept": "wave", "tags": ["sea", "water"] },
      { "concept": "tide", "tags": ["sea", "water"] },
      { "concept": "salt", "tags": ["sea"] },
      { "concept": "storm", "tags": ["weather", "sea"] },
      { "concept": "harbour", "tags": ["sea", "settlement", "place"] },
      { "concept": "sail", "tags": ["sea", "craft"] },
      { "concept": "ship", "tags": ["sea", "craft"] },
      { "concept": "deep", "tags": ["sea"] },
      { "concept": "current", "tags": ["sea", "water"] },
      { "concept": "foam", "tags": ["sea", "water"] },
      { "concept": "anchor", "tags": ["sea", "craft"] },
      { "concept": "horizon", "tags": ["sea", "sky", "place"] },
      { "concept": "island", "tags": ["sea", "place"] },
      { "concept": "shore", "tags": ["sea", "place"] },
      { "concept": "fathom", "tags": ["sea"] },
      { "concept": "gull", "tags": ["bird", "sea"] },
      { "concept": "brine", "tags": ["sea", "water"] },
      { "concept": "reef", "tags": ["sea", "stone"] },
      { "concept": "squall", "tags": ["weather", "sea"] },
      { "concept": "voyage", "tags": ["sea"] },
      { "concept": "mast", "tags": ["sea", "craft"] },
      { "concept": "keel", "tags": ["sea", "craft"] },
      { "concept": "drowned", "tags": ["sea", "death"] },
      { "concept": "far-shore", "tags": ["sea", "place"] },
      { "concept": "seaborne", "tags": ["sea"] },
      { "concept": "spray", "tags": ["sea", "water"] },
      { "concept": "leviathan", "tags": ["fish", "sea", "serpent"] },
      { "concept": "beacon", "tags": ["sea", "light", "craft"] },
      { "concept": "helm", "tags": ["sea", "craft"] }
    ]
  },
  "mountain": {
    "additive": true,
    "concepts": [
      { "concept": "peak", "tags": ["mountain", "place"] },
      { "concept": "granite", "tags": ["stone", "mountain"] },
      { "concept": "cliff", "tags": ["mountain", "stone", "place"] },
      { "concept": "snow", "tags": ["ice", "weather"] },
      { "concept": "ore", "tags": ["metal", "stone"] },
      { "concept": "ridge", "tags": ["mountain", "place"] },
      { "concept": "cavern", "tags": ["earth", "place"] },
      { "concept": "echo", "tags": ["sound"] },
      { "concept": "avalanche", "tags": ["mountain", "ice", "weather"] },
      { "concept": "summit", "tags": ["mountain", "place"] },
      { "concept": "delve", "tags": ["earth", "craft"] },
      { "concept": "deep-road", "tags": ["earth", "craft", "place"] },
      { "concept": "frost", "tags": ["ice", "weather"] },
      { "concept": "eagle", "tags": ["bird", "wild"] },
      { "concept": "chasm", "tags": ["earth", "place"] },
      { "concept": "boulder", "tags": ["stone"] },
      { "concept": "scree", "tags": ["stone", "mountain"] },
      { "concept": "glacier", "tags": ["ice", "mountain"] },
      { "concept": "hold", "tags": ["settlement", "place", "war"] },
      { "concept": "highborn", "tags": ["rank", "mountain"] }
    ]
  },
  "forest": {
    "additive": true,
    "concepts": [
      { "concept": "leaf", "tags": ["flora", "tree"] },
      { "concept": "root", "tags": ["flora", "tree", "earth"] },
      { "concept": "thorn", "tags": ["flora", "wild"] },
      { "concept": "oak", "tags": ["tree", "flora"] },
      { "concept": "moss", "tags": ["flora", "herb"] },
      { "concept": "grove", "tags": ["tree", "forest", "place"] },
      { "concept": "green", "tags": ["flora", "forest"] },
      { "concept": "hunt", "tags": ["wild", "war"] },
      { "concept": "shadow", "tags": ["dark"] },
      { "concept": "antler", "tags": ["beast", "wild"] },
      { "concept": "briar", "tags": ["flora", "wild"] },
      { "concept": "hollow", "tags": ["forest", "place"] },
      { "concept": "fern", "tags": ["herb", "flora"] },
      { "concept": "boar", "tags": ["beast", "wild"] },
      { "concept": "vine", "tags": ["flora"] },
      { "concept": "wildwood", "tags": ["forest", "wild", "tree"] },
      { "concept": "trail", "tags": ["wild", "place"] },
      { "concept": "quiet", "tags": ["virtue"] },
      { "concept": "undergrowth", "tags": ["flora", "forest"] },
      { "concept": "evergreen", "tags": ["tree", "flora"] }
    ]
  },
  "arcane": {
    "additive": true,
    "concepts": [
      { "concept": "rune", "tags": ["magic", "craft"] },
      { "concept": "veil", "tags": ["magic", "dark"] },
      { "concept": "spell", "tags": ["magic"] },
      { "concept": "spirit", "tags": ["spirit", "magic"] },
      { "concept": "dream", "tags": ["magic", "spirit"] },
      { "concept": "ward", "tags": ["magic", "war"] },
      { "concept": "ether", "tags": ["magic", "sky"] },
      { "concept": "glyph", "tags": ["magic", "craft"] },
      { "concept": "star", "tags": ["celestial"] },
      { "concept": "moon", "tags": ["celestial"] },
      { "concept": "hollow", "tags": ["magic", "place"] },
      { "concept": "whisper", "tags": ["sound", "magic"] },
      { "concept": "sigil", "tags": ["magic", "craft"] },
      { "concept": "aether", "tags": ["magic", "sky"] },
      { "concept": "unseen", "tags": ["magic", "spirit"] },
      { "concept": "threshold", "tags": ["magic", "place"] },
      { "concept": "binding", "tags": ["magic"] },
      { "concept": "far-mind", "tags": ["magic", "wisdom"] },
      { "concept": "twilight", "tags": ["dark", "light", "celestial"] },
      { "concept": "wyrd", "tags": ["magic", "fortune", "death"] }
    ]
  },
  "desert": {
    "additive": true,
    "concepts": [
      { "concept": "sand", "tags": ["earth"] },
      { "concept": "sun", "tags": ["celestial", "light"] },
      { "concept": "dune", "tags": ["earth", "place"] },
      { "concept": "mirage", "tags": ["light", "magic"] },
      { "concept": "ember", "tags": ["fire"] },
      { "concept": "scorpion", "tags": ["beast", "wild"] },
      { "concept": "dry", "tags": ["weather"] },
      { "concept": "oasis", "tags": ["water", "place"] },
      { "concept": "dust", "tags": ["earth"] },
      { "concept": "glare", "tags": ["light"] },
      { "concept": "thirst", "tags": ["water"] },
      { "concept": "wanderer", "tags": ["wild"] },
      { "concept": "caravan", "tags": ["trade"] },
      { "concept": "scorched", "tags": ["fire"] },
      { "concept": "sirocco", "tags": ["weather"] },
      { "concept": "waterless", "tags": ["water"] },
      { "concept": "flint", "tags": ["stone", "fire"] },
      { "concept": "vulture", "tags": ["bird", "death", "wild"] },
      { "concept": "far-road", "tags": ["place", "trade"] },
      { "concept": "sunblind", "tags": ["light"] }
    ]
  },
  "mercantile": {
    "additive": true,
    "concepts": [
      { "concept": "coin", "tags": ["wealth", "trade"] },
      { "concept": "gate", "tags": ["settlement", "place"] },
      { "concept": "guild", "tags": ["trade", "craft"] },
      { "concept": "road", "tags": ["place", "trade"] },
      { "concept": "market", "tags": ["trade", "settlement"] },
      { "concept": "bell", "tags": ["craft", "sound"] },
      { "concept": "ledger", "tags": ["trade", "craft"] },
      { "concept": "tower", "tags": ["settlement", "place"] },
      { "concept": "key", "tags": ["craft"] },
      { "concept": "scale", "tags": ["trade", "craft"] },
      { "concept": "bridge", "tags": ["settlement", "place"] },
      { "concept": "toll", "tags": ["trade"] },
      { "concept": "banker", "tags": ["trade", "wealth"] },
      { "concept": "contract", "tags": ["trade"] },
      { "concept": "quarter", "tags": ["settlement", "place"] },
      { "concept": "counting-house", "tags": ["trade", "settlement"] },
      { "concept": "seal", "tags": ["craft", "trade"] },
      { "concept": "vault", "tags": ["wealth", "settlement"] },
      { "concept": "wheelwright", "tags": ["craft", "trade"] },
      { "concept": "highroad", "tags": ["place", "trade"] }
    ]
  },
  "priestly": {
    "additive": true,
    "concepts": [
      { "concept": "light", "tags": ["light", "sacred"] },
      { "concept": "temple", "tags": ["sacred", "settlement", "place"] },
      { "concept": "prayer", "tags": ["sacred"] },
      { "concept": "saint", "tags": ["sacred", "rank"] },
      { "concept": "vow", "tags": ["sacred", "virtue"] },
      { "concept": "dawn", "tags": ["light", "celestial", "sacred"] },
      { "concept": "incense", "tags": ["sacred", "craft"] },
      { "concept": "pilgrim", "tags": ["sacred", "wild"] },
      { "concept": "grace", "tags": ["beauty", "sacred", "virtue"] },
      { "concept": "ashes", "tags": ["sacred", "death", "fire"] },
      { "concept": "relic", "tags": ["sacred", "craft"] },
      { "concept": "hymn", "tags": ["sacred", "sound"] },
      { "concept": "cloister", "tags": ["sacred", "settlement", "place"] },
      { "concept": "penitent", "tags": ["sacred"] },
      { "concept": "sanctified", "tags": ["sacred"] },
      { "concept": "vigil", "tags": ["sacred", "light"] },
      { "concept": "sacred-fire", "tags": ["sacred", "fire"] },
      { "concept": "confessor", "tags": ["sacred", "rank"] },
      { "concept": "shroud", "tags": ["sacred", "death"] },
      { "concept": "benediction", "tags": ["sacred"] }
    ]
  },
  "agrarian": {
    "additive": true,
    "concepts": [
      { "concept": "field", "tags": ["earth", "place", "grain"] },
      { "concept": "grain", "tags": ["grain", "flora"] },
      { "concept": "harvest", "tags": ["grain", "fortune"] },
      { "concept": "ox", "tags": ["beast"] },
      { "concept": "plough", "tags": ["craft"] },
      { "concept": "hearth", "tags": ["hearth", "fire", "home"] },
      { "concept": "seed", "tags": ["flora", "grain"] },
      { "concept": "meadow", "tags": ["flora", "place", "wild"] },
      { "concept": "shepherd", "tags": ["beast", "craft"] },
      { "concept": "orchard", "tags": ["tree", "fruit", "place"] },
      { "concept": "furrow", "tags": ["earth"] },
      { "concept": "millstone", "tags": ["craft", "stone"] },
      { "concept": "cattle", "tags": ["beast"] },
      { "concept": "well-fed", "tags": ["hearth", "fortune"] },
      { "concept": "sunlit", "tags": ["light"] },
      { "concept": "homestead", "tags": ["hearth", "settlement", "home", "place"] },
      { "concept": "scythe", "tags": ["craft"] },
      { "concept": "fallow", "tags": ["earth"] },
      { "concept": "greenrow", "tags": ["flora", "place"] },
      { "concept": "goodhearth", "tags": ["hearth", "home", "fortune"] }
    ]
  }
};
var DRIFT_PACKS = {
  "romance_softening": {
    "effectFamily": "softening",
    "direction": "erosion",
    "appliesTo": "descent",
    "plainDescription": "Hard stops soften, turn breathy, then vanish; doubles and endings wear down.",
    "why": "The Western Romance path (Latin to Spanish/Italian): vita-like forms wear toward vida-like ones. Names come out fluid and worn.",
    "waves": [
      {
        "stage": "early",
        "plainDescription": "Voiceless stops voice between vowels, then doubles simplify.",
        "rules": [
          {
            "from": "t",
            "to": "d",
            "when": "intervocalic",
            "gloss": "t voices to d between vowels"
          },
          {
            "from": "k",
            "to": "g",
            "when": "intervocalic",
            "gloss": "k voices to g between vowels"
          },
          {
            "from": "c",
            "to": "g",
            "when": "intervocalic",
            "gloss": "c voices to g between vowels"
          },
          {
            "from": "p",
            "to": "b",
            "when": "intervocalic",
            "gloss": "p voices to b between vowels"
          },
          {
            "from": "pp",
            "to": "p",
            "when": "always",
            "gloss": "double p simplifies"
          },
          {
            "from": "tt",
            "to": "t",
            "when": "always",
            "gloss": "double t simplifies"
          },
          {
            "from": "kk",
            "to": "k",
            "when": "always",
            "gloss": "double k simplifies"
          },
          {
            "from": "ll",
            "to": "l",
            "when": "always",
            "gloss": "double l simplifies"
          },
          {
            "from": "nn",
            "to": "n",
            "when": "always",
            "gloss": "double n simplifies"
          }
        ]
      },
      {
        "stage": "middle",
        "plainDescription": "Voiced stops turn breathy, k softens before front vowels, and weak middle vowels drop.",
        "rules": [
          {
            "from": "d",
            "to": "dh",
            "when": "intervocalic",
            "gloss": "d softens to dh between vowels"
          },
          {
            "from": "g",
            "to": "gh",
            "when": "intervocalic",
            "gloss": "g softens to gh between vowels"
          },
          {
            "from": "b",
            "to": "v",
            "when": "intervocalic",
            "gloss": "b softens to v between vowels"
          },
          {
            "from": "T",
            "to": "D",
            "when": "always",
            "after": "V",
            "before": "R",
            "gloss": "a stop voices between a vowel and l or r"
          },
          {
            "from": "T",
            "to": "D",
            "when": "always",
            "after": "R",
            "before": "V",
            "gloss": "a stop voices after l or r inside a word"
          },
          {
            "from": "k",
            "to": "ch",
            "when": "before_vowel",
            "before": "i",
            "gloss": "k softens to ch before i"
          },
          {
            "from": "k",
            "to": "ch",
            "when": "before_vowel",
            "before": "e",
            "gloss": "k softens to ch before e"
          },
          {
            "from": "V",
            "to": "",
            "when": "unstressed",
            "after": "VC",
            "before": "CV",
            "gloss": "unstressed vowels drop out between single consonants"
          },
          {
            "from": "m",
            "to": "n",
            "when": "final",
            "gloss": "final m becomes n"
          }
        ]
      },
      {
        "stage": "late",
        "plainDescription": "Breathy consonants vanish, clusters even out, vowels left side by side merge, and endings wear off.",
        "rules": [
          {
            "from": "gh",
            "to": "",
            "when": "after_vowel",
            "gloss": "gh is lost after a vowel"
          },
          {
            "from": "dh",
            "to": "",
            "when": "after_vowel",
            "gloss": "dh is lost after a vowel"
          },
          {
            "from": "D",
            "to": "",
            "when": "always",
            "after": "V",
            "before": "R",
            "gloss": "a voiced stop fades between a vowel and l or r"
          },
          {
            "from": "kt",
            "to": "tt",
            "when": "always",
            "gloss": "kt evens out to tt"
          },
          {
            "from": "rr",
            "to": "r",
            "when": "always",
            "gloss": "double r simplifies"
          },
          {
            "from": "RN",
            "to": "22",
            "when": "always",
            "after": "V",
            "gloss": "l or r takes on the sound of a following m or n"
          },
          {
            "from": "aa",
            "to": "a",
            "when": "always",
            "gloss": "vowels left touching merge"
          },
          {
            "from": "oo",
            "to": "o",
            "when": "always",
            "gloss": "vowels left touching merge"
          },
          {
            "from": "ae",
            "to": "e",
            "when": "always",
            "gloss": "ae levels to e"
          },
          {
            "from": "au",
            "to": "o",
            "when": "always",
            "gloss": "au levels to o"
          },
          {
            "from": "e",
            "to": "",
            "when": "final",
            "gloss": "final e is lost"
          },
          {
            "from": "o",
            "to": "",
            "when": "final",
            "gloss": "final o is lost"
          },
          {
            "from": "n",
            "to": "",
            "when": "final",
            "after": "V",
            "gloss": "final n is lost after a vowel"
          }
        ]
      }
    ]
  },
  "celtic_lenition": {
    "effectFamily": "softening",
    "direction": "erosion",
    "appliesTo": "descent",
    "plainDescription": "Consonants between vowels weaken to fricatives and h, which then fade; endings and weak vowels fall.",
    "why": "The Celtic lenition pattern: consonants soften between vowels in distinctive ways (s>h, m>v) that give a different flavour from the Romance path.",
    "waves": [
      {
        "stage": "early",
        "plainDescription": "Consonants between vowels weaken to fricatives and h.",
        "rules": [
          {
            "from": "t",
            "to": "th",
            "when": "intervocalic",
            "gloss": "t weakens to th"
          },
          {
            "from": "c",
            "to": "gh",
            "when": "intervocalic",
            "gloss": "c weakens to gh"
          },
          {
            "from": "k",
            "to": "gh",
            "when": "intervocalic",
            "gloss": "k weakens to gh"
          },
          {
            "from": "b",
            "to": "v",
            "when": "intervocalic",
            "gloss": "b weakens to v"
          },
          {
            "from": "m",
            "to": "v",
            "when": "intervocalic",
            "gloss": "m weakens to v (the Irish 'mh')"
          },
          {
            "from": "s",
            "to": "h",
            "when": "intervocalic",
            "gloss": "s weakens to h"
          },
          {
            "from": "d",
            "to": "dh",
            "when": "intervocalic",
            "gloss": "d weakens to dh"
          },
          {
            "from": "g",
            "to": "gh",
            "when": "intervocalic",
            "gloss": "g weakens to gh"
          }
        ]
      },
      {
        "stage": "middle",
        "plainDescription": "The h fades, final vowels fall, and a surviving i colours the vowel before it.",
        "rules": [
          {
            "from": "a",
            "to": "e",
            "when": "always",
            "before": "C+i",
            "gloss": "a becomes e when the next syllable has i"
          },
          {
            "from": "o",
            "to": "e",
            "when": "always",
            "before": "C+i",
            "gloss": "o becomes e when the next syllable has i"
          },
          {
            "from": "h",
            "to": "",
            "when": "intervocalic",
            "gloss": "h is lost between vowels"
          },
          {
            "from": "D",
            "to": "",
            "when": "always",
            "after": "R",
            "before": "V",
            "gloss": "a voiced stop fades between l or r and a vowel"
          },
          {
            "from": "e",
            "to": "",
            "when": "final",
            "gloss": "final e is lost"
          },
          {
            "from": "a",
            "to": "",
            "when": "final",
            "gloss": "final a is lost"
          },
          {
            "from": "i",
            "to": "",
            "when": "final",
            "gloss": "final i is lost"
          }
        ]
      },
      {
        "stage": "late",
        "plainDescription": "Weak middle vowels drop, and the old fricatives fade in turn.",
        "rules": [
          {
            "from": "V",
            "to": "",
            "when": "unstressed",
            "after": "VC",
            "before": "CV",
            "gloss": "unstressed vowels drop out between single consonants"
          },
          {
            "from": "D",
            "to": "",
            "when": "always",
            "after": "V",
            "before": "R",
            "gloss": "a voiced stop fades between a vowel and l or r"
          },
          {
            "from": "D",
            "to": "",
            "when": "always",
            "after": "V",
            "before": "N",
            "gloss": "a voiced stop fades between a vowel and m or n"
          },
          {
            "from": "rr",
            "to": "r",
            "when": "always",
            "gloss": "double r simplifies"
          },
          {
            "from": "T",
            "to": "D",
            "when": "always",
            "after": "R",
            "before": "V",
            "gloss": "a stop voices after l or r inside a word"
          },
          {
            "from": "rg",
            "to": "r",
            "when": "final",
            "gloss": "final rg simplifies to r"
          },
          {
            "from": "gh",
            "to": "",
            "when": "after_vowel",
            "gloss": "gh is lost after a vowel"
          },
          {
            "from": "th",
            "to": "h",
            "when": "intervocalic",
            "gloss": "th weakens to h"
          },
          {
            "from": "nd",
            "to": "n",
            "when": "always",
            "gloss": "nd simplifies to n"
          },
          {
            "from": "dh",
            "to": "",
            "when": "final",
            "gloss": "final dh is lost"
          },
          {
            "from": "o",
            "to": "",
            "when": "final",
            "gloss": "final o is lost"
          },
          {
            "from": "u",
            "to": "",
            "when": "final",
            "gloss": "final u is lost"
          }
        ]
      }
    ]
  },
  "vowel_melting": {
    "effectFamily": "softening",
    "direction": "erosion",
    "appliesTo": "descent",
    "plainDescription": "Touching vowels merge, weak vowels blur to e, and the blurred ones drop out.",
    "why": "The path toward French-like smoothing, where vowel clusters melt into single sounds and endings blur.",
    "waves": [
      {
        "stage": "early",
        "plainDescription": "Doubled and touching vowels melt into single ones.",
        "rules": [
          {
            "from": "aa",
            "to": "a",
            "when": "always",
            "gloss": "long a shortens"
          },
          {
            "from": "ee",
            "to": "e",
            "when": "always",
            "gloss": "long e shortens"
          },
          {
            "from": "oo",
            "to": "o",
            "when": "always",
            "gloss": "long o shortens"
          },
          {
            "from": "ii",
            "to": "i",
            "when": "always",
            "gloss": "long i shortens"
          },
          {
            "from": "ae",
            "to": "e",
            "when": "always",
            "gloss": "ae melts to e"
          },
          {
            "from": "oe",
            "to": "e",
            "when": "always",
            "gloss": "oe melts to e"
          },
          {
            "from": "ea",
            "to": "a",
            "when": "always",
            "gloss": "ea melts to a"
          },
          {
            "from": "ou",
            "to": "u",
            "when": "always",
            "gloss": "ou melts to u"
          },
          {
            "from": "eo",
            "to": "o",
            "when": "always",
            "gloss": "eo melts to o"
          },
          {
            "from": "au",
            "to": "o",
            "when": "always",
            "gloss": "au melts to o"
          },
          {
            "from": "ai",
            "to": "e",
            "when": "always",
            "gloss": "ai melts to e"
          },
          {
            "from": "ia",
            "to": "e",
            "when": "always",
            "gloss": "ia melts to e"
          },
          {
            "from": "o",
            "to": "a",
            "when": "unstressed",
            "gloss": "unstressed o opens to a"
          },
          {
            "from": "u",
            "to": "o",
            "when": "unstressed",
            "gloss": "unstressed u opens to o"
          }
        ]
      },
      {
        "stage": "middle",
        "plainDescription": "Weak vowels blur towards a neutral e.",
        "rules": [
          {
            "from": "a",
            "to": "e",
            "when": "unstressed",
            "gloss": "unstressed a blurs to e"
          },
          {
            "from": "i",
            "to": "e",
            "when": "unstressed",
            "gloss": "unstressed i blurs to e"
          }
        ]
      },
      {
        "stage": "late",
        "plainDescription": "The blurred e drops out, and l and r melt into the vowel before them.",
        "rules": [
          {
            "from": "e",
            "to": "",
            "when": "unstressed",
            "after": "VC",
            "before": "CV",
            "gloss": "unstressed e drops out between single consonants"
          },
          {
            "from": "l",
            "to": "u",
            "when": "always",
            "after": "V",
            "before": "C",
            "gloss": "l melts into the vowel before it when a consonant follows"
          },
          {
            "from": "r",
            "to": "",
            "when": "always",
            "after": "V",
            "before": "C",
            "gloss": "r melts into the vowel before it when a consonant follows"
          },
          {
            "from": "e",
            "to": "",
            "when": "final",
            "gloss": "final e is lost"
          }
        ]
      }
    ]
  },
  "syllable_erosion": {
    "effectFamily": "compression",
    "direction": "erosion",
    "appliesTo": "descent",
    "plainDescription": "Weak vowels, final sounds and crowded clusters fall away, so words keep getting shorter.",
    "why": "The literal 'Ban-hok becomes Bannock' path (rassaku Part III): speakers wear names down toward what is easiest to say. The clearest demonstration of the ease law.",
    "waves": [
      {
        "stage": "early",
        "plainDescription": "The h between vowels drops and final vowels fall away.",
        "rules": [
          {
            "from": "h",
            "to": "",
            "when": "intervocalic",
            "gloss": "h is lost between vowels"
          },
          {
            "from": "e",
            "to": "",
            "when": "final",
            "gloss": "final e is lost"
          },
          {
            "from": "a",
            "to": "",
            "when": "final",
            "gloss": "final a is lost"
          },
          {
            "from": "nn",
            "to": "n",
            "when": "always",
            "gloss": "double n simplifies"
          },
          {
            "from": "ll",
            "to": "l",
            "when": "always",
            "gloss": "double l simplifies"
          },
          {
            "from": "tt",
            "to": "t",
            "when": "always",
            "gloss": "double t simplifies"
          }
        ]
      },
      {
        "stage": "middle",
        "plainDescription": "Weak middle vowels drop and crowded clusters lose a stop.",
        "rules": [
          {
            "from": "V",
            "to": "",
            "when": "unstressed",
            "after": "VC",
            "before": "CV",
            "gloss": "unstressed vowels drop out between single consonants"
          },
          {
            "from": "T",
            "to": "",
            "when": "always",
            "after": "C",
            "before": "C",
            "gloss": "a voiceless stop is lost when trapped between consonants"
          },
          {
            "from": "o",
            "to": "",
            "when": "final",
            "gloss": "final o is lost"
          },
          {
            "from": "i",
            "to": "",
            "when": "final",
            "gloss": "final i is lost"
          },
          {
            "from": "u",
            "to": "",
            "when": "final",
            "gloss": "final u is lost"
          }
        ]
      },
      {
        "stage": "late",
        "plainDescription": "Final consonants wear off and vowels left at the end start to weaken.",
        "rules": [
          {
            "from": "T",
            "to": "",
            "when": "final",
            "after": "V",
            "gloss": "a final voiceless stop is lost after a vowel"
          },
          {
            "from": "D",
            "to": "",
            "when": "final",
            "after": "C",
            "gloss": "a final voiced stop is lost after a consonant"
          },
          {
            "from": "n",
            "to": "",
            "when": "final",
            "after": "V",
            "gloss": "final n is lost after a vowel"
          },
          {
            "from": "o",
            "to": "a",
            "when": "unstressed",
            "gloss": "unstressed o opens to a"
          },
          {
            "from": "u",
            "to": "o",
            "when": "unstressed",
            "gloss": "unstressed u opens to o"
          }
        ]
      }
    ]
  },
  "vowel_shift": {
    "effectFamily": "vowel-shift",
    "direction": "shift",
    "appliesTo": "descent",
    "plainDescription": "Vowels rotate through the mouth in a chain that never quite settles. Consonants stay put.",
    "why": "The Great-Vowel-Shift feel. Ordered as a push chain (o>u fires before a>o) so the vowels rotate without merging into each other.",
    "waves": [
      {
        "stage": "early",
        "plainDescription": "Back vowels raise in a push chain.",
        "rules": [
          {
            "from": "ii",
            "to": "ai",
            "when": "always",
            "gloss": "long i breaks into ai"
          },
          {
            "from": "o",
            "to": "u",
            "when": "always",
            "gloss": "o raises to u, clearing the slot"
          },
          {
            "from": "a",
            "to": "o",
            "when": "always",
            "gloss": "a raises into the vacated slot"
          }
        ]
      },
      {
        "stage": "middle",
        "plainDescription": "Front vowels drop into the space a left behind.",
        "rules": [
          {
            "from": "e",
            "to": "a",
            "when": "always",
            "gloss": "e lowers to a"
          },
          {
            "from": "i",
            "to": "e",
            "when": "always",
            "gloss": "i lowers to e"
          }
        ]
      },
      {
        "stage": "late",
        "plainDescription": "The crowded back vowel moves forward, and the rotation can begin again.",
        "rules": [
          {
            "from": "u",
            "to": "i",
            "when": "always",
            "gloss": "u fronts to i"
          },
          {
            "from": "oi",
            "to": "ei",
            "when": "always",
            "gloss": "oi fronts to ei"
          }
        ]
      }
    ]
  },
  "germanic_hardening": {
    "effectFamily": "hardening",
    "direction": "shift",
    "appliesTo": "descent",
    "plainDescription": "A first consonant shift, then vowel colouring and lost endings, then a second consonant shift.",
    "why": "The Germanic path: p/t/k become fricatives while b/d/g harden into p/t/k. Ordered so the two waves stay distinct in a single pass.",
    "waves": [
      {
        "stage": "early",
        "plainDescription": "The first consonant shift: stops become fricatives, and voiced stops harden.",
        "rules": [
          {
            "from": "p",
            "to": "f",
            "when": "always",
            "gloss": "p becomes f, before b fills its slot"
          },
          {
            "from": "t",
            "to": "th",
            "when": "always",
            "gloss": "t becomes th"
          },
          {
            "from": "k",
            "to": "h",
            "when": "always",
            "gloss": "k becomes h"
          },
          {
            "from": "b",
            "to": "p",
            "when": "always",
            "gloss": "b hardens to p"
          },
          {
            "from": "d",
            "to": "t",
            "when": "always",
            "gloss": "d hardens to t"
          },
          {
            "from": "g",
            "to": "k",
            "when": "always",
            "gloss": "g hardens to k"
          },
          {
            "from": "v",
            "to": "f",
            "when": "final",
            "gloss": "final v hardens to f"
          },
          {
            "from": "z",
            "to": "s",
            "when": "final",
            "gloss": "final z hardens to s"
          }
        ]
      },
      {
        "stage": "middle",
        "plainDescription": "Vowels shift towards a following i, s turns to r, and weak final vowels fall.",
        "rules": [
          {
            "from": "a",
            "to": "e",
            "when": "always",
            "before": "C+i",
            "gloss": "a becomes e when the next syllable has i"
          },
          {
            "from": "o",
            "to": "e",
            "when": "always",
            "before": "C+i",
            "gloss": "o becomes e when the next syllable has i"
          },
          {
            "from": "s",
            "to": "r",
            "when": "intervocalic",
            "gloss": "s turns to r between vowels"
          },
          {
            "from": "V",
            "to": "",
            "when": "final",
            "after": "C",
            "gloss": "a weak final vowel is lost after a consonant"
          }
        ]
      },
      {
        "stage": "late",
        "plainDescription": "The second consonant shift, which refills the slots the first one emptied.",
        "rules": [
          {
            "from": "p",
            "to": "f",
            "when": "after_vowel",
            "gloss": "p opens to f after a vowel"
          },
          {
            "from": "t",
            "to": "s",
            "when": "after_vowel",
            "gloss": "t opens to s after a vowel"
          },
          {
            "from": "k",
            "to": "ch",
            "when": "after_vowel",
            "gloss": "k opens to ch after a vowel"
          },
          {
            "from": "th",
            "to": "d",
            "when": "always",
            "gloss": "th hardens to d"
          },
          {
            "from": "f",
            "to": "v",
            "when": "intervocalic",
            "gloss": "f voices between vowels"
          },
          {
            "from": "a",
            "to": "e",
            "when": "unstressed",
            "gloss": "unstressed a blurs to e"
          }
        ]
      }
    ]
  },
  "prestige_exonym": {
    "effectFamily": "reshaping",
    "direction": "shift",
    "appliesTo": "loanword",
    "plainDescription": "Adapts a foreign name to a borrower who lacks its harder sounds: fricatives plainen, exotic letters simplify, glottal marks drop.",
    "why": "The Confucius mechanic. A donor form is worn to the borrower's simpler phonology as it crosses the contact edge, which is also a readability win. Used by contact edges, not descent chains.",
    "waves": [
      {
        "stage": "early",
        "plainDescription": "The borrower's mouth simplifies the sounds it lacks.",
        "rules": [
          {
            "from": "dh",
            "to": "d",
            "when": "always",
            "gloss": "borrower lacks the soft-th, hears a plain d"
          },
          {
            "from": "gh",
            "to": "g",
            "when": "always",
            "gloss": "borrower lacks the back fricative, hears a plain g"
          },
          {
            "from": "th",
            "to": "t",
            "when": "always",
            "gloss": "borrower flattens th to t"
          },
          {
            "from": "x",
            "to": "k",
            "when": "always",
            "gloss": "borrower reads x as a plain k"
          },
          {
            "from": "'",
            "to": "",
            "when": "always",
            "gloss": "borrower ignores the glottal mark it cannot say"
          },
          {
            "from": "kh",
            "to": "k",
            "when": "always",
            "gloss": "aspirate simplifies"
          }
        ]
      }
    ]
  }
};
var NAMING_TRADITIONS = {
  "old_norse": {
    "label": "Old Norse naming",
    "subtitle": "Norse \xB7 Scandinavian",
    "contentPolicy": {
      "favour": [
        "beast",
        "war",
        "strength",
        "sacred",
        "rank"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "beast",
          "war",
          "strength",
          "weapon",
          "rank"
        ],
        "patronymicAffix": "-son"
      },
      "feminine": {
        "themes": [
          "beauty",
          "virtue",
          "sacred",
          "fortune",
          "joy"
        ],
        "patronymicAffix": "-dottir"
      },
      "neutral": {
        "themes": [
          "beast",
          "sacred",
          "war"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "dithematic",
          "weight": 0.7
        },
        {
          "type": "single",
          "weight": 0.3
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.6
        },
        {
          "type": "feature-descriptive",
          "weight": 0.4
        }
      ],
      "house": [
        {
          "type": "founder-line",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "by",
          "meaning": "village",
          "position": "suffix"
        },
        {
          "form": "thorpe",
          "meaning": "outlying farm",
          "position": "suffix"
        },
        {
          "form": "gard",
          "meaning": "enclosure",
          "position": "suffix"
        },
        {
          "form": "stad",
          "meaning": "place",
          "position": "suffix"
        },
        {
          "form": "saetr",
          "meaning": "shieling",
          "position": "suffix"
        }
      ],
      "feature": [
        {
          "form": "fell",
          "meaning": "hill",
          "position": "suffix"
        },
        {
          "form": "dalr",
          "meaning": "valley",
          "position": "suffix"
        },
        {
          "form": "vik",
          "meaning": "bay",
          "position": "suffix"
        },
        {
          "form": "foss",
          "meaning": "waterfall",
          "position": "suffix"
        },
        {
          "form": "vatn",
          "meaning": "lake",
          "position": "suffix"
        },
        {
          "form": "nes",
          "meaning": "headland",
          "position": "suffix"
        }
      ]
    },
    "particles": {
      "patronymic": {
        "genitive": "s",
        "of": ""
      },
      "house": {
        "kind": "founder-line",
        "affix": "-ungar"
      }
    },
    "surnameRate": 0.8,
    "notes": "Dithematic given names plus a patronymic that changes each generation; features keep the deepest map-strata."
  },
  "anglo_saxon": {
    "label": "Anglo-Saxon naming",
    "subtitle": "Old English",
    "contentPolicy": {
      "favour": [
        "virtue",
        "rank",
        "war",
        "sacred",
        "kin"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "rank",
          "war",
          "virtue",
          "weapon"
        ]
      },
      "feminine": {
        "themes": [
          "virtue",
          "beauty",
          "sacred",
          "joy"
        ]
      },
      "neutral": {
        "themes": [
          "virtue",
          "rank"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "dithematic",
          "weight": 0.8
        },
        {
          "type": "single",
          "weight": 0.2
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.5
        },
        {
          "type": "possessive-settlement",
          "weight": 0.3
        },
        {
          "type": "feature-descriptive",
          "weight": 0.2
        }
      ],
      "house": [
        {
          "type": "founder-line",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "ton",
          "meaning": "farmstead",
          "position": "suffix"
        },
        {
          "form": "ham",
          "meaning": "homestead",
          "position": "suffix"
        },
        {
          "form": "wich",
          "meaning": "dwelling",
          "position": "suffix"
        },
        {
          "form": "bury",
          "meaning": "fortified place",
          "position": "suffix"
        },
        {
          "form": "worth",
          "meaning": "enclosure",
          "position": "suffix"
        },
        {
          "form": "stead",
          "meaning": "place",
          "position": "suffix"
        }
      ],
      "feature": [
        {
          "form": "ford",
          "meaning": "river crossing",
          "position": "suffix"
        },
        {
          "form": "mere",
          "meaning": "lake",
          "position": "suffix"
        },
        {
          "form": "combe",
          "meaning": "valley",
          "position": "suffix"
        },
        {
          "form": "don",
          "meaning": "hill",
          "position": "suffix"
        },
        {
          "form": "ley",
          "meaning": "clearing",
          "position": "suffix"
        },
        {
          "form": "hurst",
          "meaning": "wooded hill",
          "position": "suffix"
        }
      ]
    },
    "particles": {
      "house": {
        "kind": "founder-line",
        "affix": "-ingas"
      }
    },
    "surnameRate": 0.4,
    "notes": "Dithematic names with family alliteration; -ingas marks 'the people of'."
  },
  "roman": {
    "label": "Roman naming",
    "subtitle": "Latin",
    "contentPolicy": {
      "favour": [
        "virtue",
        "beauty",
        "light",
        "beast",
        "flora"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "virtue",
          "rank",
          "strength"
        ]
      },
      "feminine": {
        "themes": [
          "beauty",
          "virtue",
          "flora"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "single",
          "weight": 0.5
        },
        {
          "type": "epithet",
          "weight": 0.5
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.6
        },
        {
          "type": "possessive-settlement",
          "weight": 0.4
        }
      ],
      "house": [
        {
          "type": "gens",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "Colonia",
          "meaning": "colony",
          "position": "prefix"
        },
        {
          "form": "Castra",
          "meaning": "fort",
          "position": "prefix"
        },
        {
          "form": "Portus",
          "meaning": "port",
          "position": "prefix"
        },
        {
          "form": "Forum",
          "meaning": "market",
          "position": "prefix"
        },
        {
          "form": "Villa",
          "meaning": "estate",
          "position": "prefix"
        }
      ],
      "feature": [
        {
          "form": "Mons",
          "meaning": "mountain",
          "position": "prefix"
        },
        {
          "form": "Flumen",
          "meaning": "river",
          "position": "prefix"
        },
        {
          "form": "Silva",
          "meaning": "forest",
          "position": "prefix"
        },
        {
          "form": "Lacus",
          "meaning": "lake",
          "position": "prefix"
        }
      ]
    },
    "particles": {
      "epithet": {
        "article": "",
        "position": "after"
      },
      "house": {
        "kind": "gens",
        "affix": "-ius"
      }
    },
    "surnameRate": 0.9,
    "notes": "Tria nomina \u2014 given + gens (family) + trait cognomen. The gens is the house name; feminine takes -ia."
  },
  "greek": {
    "label": "Ancient Greek naming",
    "subtitle": "Hellenic",
    "contentPolicy": {
      "favour": [
        "sacred",
        "virtue",
        "war",
        "celestial",
        "rank"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "war",
          "rank",
          "virtue",
          "celestial"
        ]
      },
      "feminine": {
        "themes": [
          "beauty",
          "virtue",
          "sacred",
          "joy"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "theophoric",
          "weight": 0.4
        },
        {
          "type": "dithematic",
          "weight": 0.4
        },
        {
          "type": "single",
          "weight": 0.2
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.5
        },
        {
          "type": "feature-descriptive",
          "weight": 0.3
        },
        {
          "type": "theonymic-place",
          "weight": 0.2
        }
      ],
      "house": [
        {
          "type": "founder-line",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "polis",
          "meaning": "city",
          "position": "suffix"
        },
        {
          "form": "a",
          "meaning": "place",
          "position": "suffix"
        },
        {
          "form": "ia",
          "meaning": "region",
          "position": "suffix"
        }
      ],
      "feature": [
        {
          "form": "Acro",
          "meaning": "height",
          "position": "prefix"
        },
        {
          "form": "oros",
          "meaning": "mountain",
          "position": "suffix"
        },
        {
          "form": "potamos",
          "meaning": "river",
          "position": "suffix"
        },
        {
          "form": "nesos",
          "meaning": "island",
          "position": "suffix"
        }
      ]
    },
    "particles": {
      "theophoric": {
        "relations": {
          "gift": "doros",
          "glory": "kleos",
          "ruler": "kratos",
          "people": "laos"
        },
        "order": "element-first"
      },
      "house": {
        "kind": "founder-line",
        "affix": "-idai"
      }
    },
    "surnameRate": 0.5,
    "notes": "Theophoric and dithematic given names; -idai marks a descent line (Herakleidai)."
  },
  "gaelic": {
    "label": "Gaelic naming",
    "subtitle": "Irish \xB7 Scottish",
    "contentPolicy": {
      "favour": [
        "virtue",
        "beast",
        "sacred",
        "flora",
        "wild"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "beast",
          "war",
          "virtue",
          "rank"
        ]
      },
      "feminine": {
        "themes": [
          "beauty",
          "virtue",
          "sacred",
          "flora"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "single",
          "weight": 0.7
        },
        {
          "type": "epithet",
          "weight": 0.3
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.6
        },
        {
          "type": "feature-descriptive",
          "weight": 0.4
        }
      ],
      "house": [
        {
          "type": "clan-patronymic",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "Bally",
          "meaning": "town",
          "position": "prefix"
        },
        {
          "form": "Kil",
          "meaning": "church",
          "position": "prefix"
        },
        {
          "form": "Dun",
          "meaning": "fort",
          "position": "prefix"
        },
        {
          "form": "Rath",
          "meaning": "ringfort",
          "position": "prefix"
        },
        {
          "form": "Lis",
          "meaning": "fort",
          "position": "prefix"
        }
      ],
      "feature": [
        {
          "form": "Inver",
          "meaning": "river mouth",
          "position": "prefix"
        },
        {
          "form": "Glen",
          "meaning": "valley",
          "position": "prefix"
        },
        {
          "form": "Ben",
          "meaning": "mountain",
          "position": "prefix"
        },
        {
          "form": "Loch",
          "meaning": "lake",
          "position": "prefix"
        },
        {
          "form": "Ard",
          "meaning": "height",
          "position": "prefix"
        },
        {
          "form": "Drum",
          "meaning": "ridge",
          "position": "prefix"
        }
      ]
    },
    "particles": {
      "epithet": {
        "article": "the",
        "position": "after"
      },
      "house": {
        "kind": "clan",
        "prefix": "Mac",
        "of": ""
      }
    },
    "surnameRate": 0.7,
    "notes": "Single given name plus a clan name (Mac 'son of', O 'grandson of') and a descriptive byname."
  },
  "welsh": {
    "label": "Welsh naming",
    "subtitle": "Brythonic",
    "contentPolicy": {
      "favour": [
        "flora",
        "water",
        "mountain",
        "virtue",
        "rank"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "rank",
          "virtue",
          "beast"
        ],
        "patronymicAffix": "ap"
      },
      "feminine": {
        "themes": [
          "beauty",
          "virtue",
          "flora"
        ],
        "patronymicAffix": "ferch"
      },
      "neutral": {
        "themes": [
          "virtue",
          "flora"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "single",
          "weight": 0.7
        },
        {
          "type": "epithet",
          "weight": 0.3
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.7
        },
        {
          "type": "feature-descriptive",
          "weight": 0.3
        }
      ],
      "house": [
        {
          "type": "clan-patronymic",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "Llan",
          "meaning": "church",
          "position": "prefix"
        },
        {
          "form": "Caer",
          "meaning": "fort",
          "position": "prefix"
        },
        {
          "form": "Tre",
          "meaning": "town",
          "position": "prefix"
        }
      ],
      "feature": [
        {
          "form": "Aber",
          "meaning": "estuary",
          "position": "prefix"
        },
        {
          "form": "Pen",
          "meaning": "head",
          "position": "prefix"
        },
        {
          "form": "Cwm",
          "meaning": "valley",
          "position": "prefix"
        },
        {
          "form": "Nant",
          "meaning": "stream",
          "position": "prefix"
        },
        {
          "form": "Bryn",
          "meaning": "hill",
          "position": "prefix"
        }
      ]
    },
    "particles": {
      "epithet": {
        "article": "",
        "position": "after"
      },
      "patronymic": {
        "of": "ap",
        "genitive": ""
      },
      "house": {
        "kind": "clan",
        "prefix": "ap",
        "of": ""
      }
    },
    "surnameRate": 0.6,
    "notes": "Patronymic with ap/ab ('son of') or ferch ('daughter of'); prefix-heavy place names."
  },
  "slavic": {
    "label": "Slavic naming",
    "subtitle": "Slavic",
    "contentPolicy": {
      "favour": [
        "rank",
        "sacred",
        "war",
        "virtue",
        "joy"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "rank",
          "war",
          "virtue",
          "sacred"
        ],
        "patronymicAffix": "-ovich"
      },
      "feminine": {
        "themes": [
          "beauty",
          "virtue",
          "sacred",
          "joy"
        ],
        "patronymicAffix": "-ovna"
      },
      "neutral": {
        "themes": [
          "rank",
          "sacred"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "dithematic",
          "weight": 0.7
        },
        {
          "type": "single",
          "weight": 0.3
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.6
        },
        {
          "type": "feature-descriptive",
          "weight": 0.4
        }
      ],
      "house": [
        {
          "type": "gens",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "grad",
          "meaning": "city",
          "position": "suffix"
        },
        {
          "form": "sk",
          "meaning": "town",
          "position": "suffix"
        },
        {
          "form": "ovo",
          "meaning": "village",
          "position": "suffix"
        },
        {
          "form": "Nov",
          "meaning": "new",
          "position": "prefix"
        }
      ],
      "feature": [
        {
          "form": "gora",
          "meaning": "mountain",
          "position": "suffix"
        },
        {
          "form": "reka",
          "meaning": "river",
          "position": "suffix"
        },
        {
          "form": "les",
          "meaning": "forest",
          "position": "suffix"
        },
        {
          "form": "ozero",
          "meaning": "lake",
          "position": "suffix"
        },
        {
          "form": "Bel",
          "meaning": "white",
          "position": "prefix"
        },
        {
          "form": "Chern",
          "meaning": "black",
          "position": "prefix"
        }
      ]
    },
    "particles": {
      "patronymic": {
        "of": "",
        "genitive": ""
      },
      "house": {
        "kind": "gens",
        "affix": "-ov"
      }
    },
    "surnameRate": 0.8,
    "notes": "Dithematic given names, patronymic (-ovich/-ovna), family names in -ov/-ski (feminine -ova/-ska)."
  },
  "puritan_english": {
    "label": "Puritan English naming",
    "subtitle": "English \xB7 devotional",
    "contentPolicy": {
      "lock": [
        "sacred",
        "virtue"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "sacred",
          "virtue"
        ]
      },
      "feminine": {
        "themes": [
          "virtue",
          "sacred"
        ]
      },
      "neutral": {
        "themes": [
          "virtue",
          "sacred"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "single",
          "weight": 0.9
        },
        {
          "type": "epithet",
          "weight": 0.1
        }
      ],
      "place": [
        {
          "type": "single",
          "weight": 0.5
        },
        {
          "type": "descriptive-generic",
          "weight": 0.5
        }
      ],
      "house": [
        {
          "type": "occupational",
          "weight": 0.6
        },
        {
          "type": "locative",
          "weight": 0.4
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "New",
          "meaning": "new",
          "position": "prefix"
        },
        {
          "form": "Mount",
          "meaning": "mount",
          "position": "prefix"
        },
        {
          "form": "field",
          "meaning": "field",
          "position": "suffix"
        },
        {
          "form": "haven",
          "meaning": "haven",
          "position": "suffix"
        }
      ],
      "feature": [
        {
          "form": "field",
          "meaning": "field",
          "position": "suffix"
        },
        {
          "form": "brook",
          "meaning": "brook",
          "position": "suffix"
        }
      ]
    },
    "particles": {
      "epithet": {
        "article": "",
        "position": "after"
      },
      "house": {
        "kind": "occupational"
      }
    },
    "surnameRate": 0.9,
    "notes": "The given name IS a virtue (Faith, Prudence, Increase); surnames stay ordinary English (occupational/locative)."
  },
  "finnic": {
    "label": "Finnic naming",
    "subtitle": "Finnic",
    "contentPolicy": {
      "favour": [
        "flora",
        "forest",
        "water",
        "weather",
        "beast",
        "ice"
      ]
    },
    "genders": {
      "masculine": {
        "themes": [
          "beast",
          "forest",
          "strength",
          "weather"
        ],
        "patronymicAffix": "-poika"
      },
      "feminine": {
        "themes": [
          "flora",
          "water",
          "light",
          "beauty"
        ],
        "patronymicAffix": "-tytar"
      },
      "neutral": {
        "themes": [
          "forest",
          "water"
        ]
      }
    },
    "patterns": {
      "personal": [
        {
          "type": "single",
          "weight": 0.8
        },
        {
          "type": "dithematic",
          "weight": 0.2
        }
      ],
      "place": [
        {
          "type": "descriptive-generic",
          "weight": 0.6
        },
        {
          "type": "feature-descriptive",
          "weight": 0.4
        }
      ],
      "house": [
        {
          "type": "occupational",
          "weight": 1
        }
      ]
    },
    "toponymicGenerics": {
      "settlement": [
        {
          "form": "la",
          "meaning": "place of",
          "position": "suffix"
        },
        {
          "form": "kyla",
          "meaning": "village",
          "position": "suffix"
        }
      ],
      "feature": [
        {
          "form": "jarvi",
          "meaning": "lake",
          "position": "suffix"
        },
        {
          "form": "joki",
          "meaning": "river",
          "position": "suffix"
        },
        {
          "form": "maki",
          "meaning": "hill",
          "position": "suffix"
        },
        {
          "form": "saari",
          "meaning": "island",
          "position": "suffix"
        },
        {
          "form": "vaara",
          "meaning": "forested hill",
          "position": "suffix"
        },
        {
          "form": "koski",
          "meaning": "rapids",
          "position": "suffix"
        }
      ]
    },
    "particles": {
      "patronymic": {
        "of": "",
        "genitive": ""
      },
      "house": {
        "kind": "occupational",
        "affix": "-nen"
      }
    },
    "surnameRate": 0.6,
    "notes": "Nature single-roots, patronymic (-poika/-tytar), family names in -nen from nature/place."
  }
};

// src/engine.ts
var PLACE_TYPE_DRIFT_DEPTH = {
  feature: 3,
  continent: 2,
  kingdom: 1,
  settlement: 0
};
function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
  }
  return () => {
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}
function mulberry32(a) {
  return () => {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var shortHash = (s) => xmur3(s)().toString(36);
function rngFrom(seed) {
  return mulberry32(xmur3(seed)());
}
function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}
function sample(rng, arr, n) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}
var VOWELS = new Set("aeiou");
var SONORANTS = new Set("lrn");
var LEGAL_ONSETS = /* @__PURE__ */ new Set([
  ..."bcdfghjklmnpqrstvwz",
  "sh",
  "ch",
  "th",
  "wh",
  "qu",
  "bl",
  "br",
  "cl",
  "cr",
  "dr",
  "dw",
  "fl",
  "fr",
  "gl",
  "gr",
  "gn",
  "kl",
  "kr",
  "pl",
  "pr",
  "sc",
  "sk",
  "sl",
  "sm",
  "sn",
  "sp",
  "st",
  "sw",
  "tr",
  "tw",
  "scr",
  "skr",
  "spl",
  "spr",
  "str",
  "shr",
  "thr",
  "squ"
]);
var NAME_BLOCKLIST = ["obam", "hitler", "stalin", "noel", "jesus", "allah", "satan"];
var isVowel = (c, i) => VOWELS.has(c) || c === "y" && i > 0;
function syllabify(word) {
  const w = word.toLowerCase();
  const nuclei = [];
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
  const sylls = [];
  let startIdx = 0;
  for (let n = 0; n < nuclei.length - 1; n++) {
    const clusterStart = nuclei[n][1];
    const clusterEnd = nuclei[n + 1][0];
    const cluster = w.slice(clusterStart, clusterEnd);
    let onsetLen = 0;
    for (let len = Math.min(3, cluster.length); len >= 1; len--) {
      if (LEGAL_ONSETS.has(cluster.slice(cluster.length - len))) {
        onsetLen = len;
        break;
      }
    }
    if (cluster.length === 1) onsetLen = 1;
    if (onsetLen === 0) onsetLen = 1;
    const boundary = clusterEnd - onsetLen;
    sylls.push(w.slice(startIdx, boundary));
    startIdx = boundary;
  }
  sylls.push(w.slice(startIdx));
  return sylls.filter((s) => s.length > 0);
}
var NUCLEUS_MAP = {
  ae: "ay",
  ai: "eye",
  ei: "ay",
  ey: "ay",
  oi: "oy",
  oy: "oy",
  au: "ow",
  eu: "yoo",
  ou: "oo",
  ui: "wee",
  ua: "wah",
  oe: "oh",
  ao: "ah-oh",
  io: "ee-oh",
  ia: "ee-ah",
  ea: "ay-ah",
  aio: "ay-oh",
  oa: "oh-ah",
  ya: "yah",
  yo: "yoh"
};
function respellSyllable(syl, isFinal) {
  var _a, _b, _c;
  let s = syl;
  s = s.replace(/c(?=[ei])/g, "s").replace(/c/g, "k").replace(/qu/g, "kw");
  let n0 = -1, n1 = -1;
  for (let i = 0; i < s.length; i++) {
    if (isVowel(s[i], i)) {
      if (n0 < 0) n0 = i;
      n1 = i + 1;
    } else if (n0 >= 0) break;
  }
  if (n0 < 0) return s;
  const onset = s.slice(0, n0), nucleus = s.slice(n0, n1), coda = s.slice(n1);
  if (coda.startsWith("r") && ["ai", "ei", "ae", "oi", "eir", "air"].includes(nucleus)) {
    return onset + nucleus + coda;
  }
  let spoken = (_a = NUCLEUS_MAP[nucleus]) != null ? _a : NUCLEUS_MAP[nucleus.replace(/y/g, "i")];
  if (!spoken) {
    const open = coda.length === 0;
    const v = nucleus.replace(/y/g, "i");
    if (open) spoken = (_b = { a: "ah", e: isFinal ? "eh" : "eh", i: "ee", o: "oh", u: "oo" }[v]) != null ? _b : v;
    else spoken = (_c = { a: "a", e: "e", i: "i", o: "o", u: "u" }[v]) != null ? _c : v;
  }
  return onset + spoken + coda;
}
function pronounce(name, stress = "initial") {
  const sylls = syllabify(name);
  const stressIdx = sylls.length <= 1 ? 0 : stress === "initial" ? 0 : Math.max(0, sylls.length - 2);
  return sylls.map((s, i) => {
    const spoken = respellSyllable(s, i === sylls.length - 1);
    return i === stressIdx ? spoken.toUpperCase() : spoken.toLowerCase();
  }).join("-");
}
function hasUnstressedOpenMedialU(name) {
  const sylls = syllabify(name);
  for (let i = 1; i < sylls.length - 1; i++) {
    const s = sylls[i];
    if (s.endsWith("u") && !s.endsWith("au") && !s.endsWith("eu") && !s.endsWith("ou")) return true;
  }
  return false;
}
function medialVowelRun3(name) {
  return /[aeiou]{3}/.test(name.toLowerCase().slice(1));
}
function levenshtein(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp = Array.from(
    { length: a.length + 1 },
    (_, i) => [i, ...new Array(b.length).fill(0)]
  );
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}
function gateName(name, culture, parts, sessionNames, opts = {}) {
  var _a;
  const lower = name.toLowerCase();
  const els = parts.map((p) => p.element.toLowerCase().replace(/^-/, ""));
  if (new Set(els).size !== els.length) return { pass: false, reason: "element repeated" };
  for (let i = 0; i < els.length - 1; i++) {
    const a = els[i], b = els[i + 1];
    if (a.slice(-2) === b.slice(0, 2) && a.length > 1 && b.length > 1) return { pass: false, reason: "seam echo" };
  }
  if (/(.{2,3})\1/.test(lower)) return { pass: false, reason: "internal stutter" };
  if (/([bcdfghjklmnpqrstvwz])\1[bcdfghjklmnpqrstvwz]/.test(lower)) return { pass: false, reason: "welded triple cluster" };
  if (hasUnstressedOpenMedialU(lower)) return { pass: false, reason: "unstressed medial U" };
  if (medialVowelRun3(lower)) return { pass: false, reason: "vowel pile-up" };
  if (NAME_BLOCKLIST.some((b) => lower.includes(b))) return { pass: false, reason: "connotation collision" };
  const sylls = syllabify(lower).length;
  const [lo, hi] = culture.syllableRange;
  const legacySlack = parts.length === 2 && parts.every((p) => p.slot === "start" || p.slot === "end") && parts[0].element.length >= 3 ? 1 : 0;
  const slack = ((_a = opts.rootCount) != null ? _a : 0) >= 2 ? Math.min(opts.rootCount - 1, 2) : legacySlack;
  if (sylls < lo || sylls > hi + slack) return { pass: false, reason: "length outside profile" };
  if (sessionNames.has(lower)) return { pass: false, reason: "duplicate in batch" };
  for (const r of culture.registry) {
    if (levenshtein(lower, r.toLowerCase()) <= 1) return { pass: false, reason: "collides with registry" };
  }
  return { pass: true };
}
var PROCEDURAL_CONSONANTS = {
  harsh: ["k", "g", "t", "d", "b", "r", "z", "k", "g", "t"],
  soft: ["l", "m", "n", "r", "s", "v", "l", "m", "n"],
  bright: ["s", "sh", "t", "s", "k", "z", "s", "sh"],
  grand: ["m", "n", "d", "r", "l", "th", "m", "n", "d"],
  exotic: ["v", "z", "n", "j", "k", "ts", "v", "n"]
};
var PROCEDURAL_VOWELS = {
  harsh: ["a", "o", "u", "a", "o"],
  soft: ["a", "e", "i", "a", "e", "ia"],
  bright: ["i", "e", "i", "e", "a"],
  grand: ["a", "o", "a", "o", "au"],
  exotic: ["ae", "oi", "a", "ei", "ai", "u"]
};
function buildProceduralElements(rng, mood) {
  const C = PROCEDURAL_CONSONANTS[mood], V = PROCEDURAL_VOWELS[mood];
  const mk = /* @__PURE__ */ new Set();
  const starts = [], middles = [], ends = [];
  const cv = () => pick(rng, C) + pick(rng, V);
  let guard = 0;
  while (starts.length < 10 && guard++ < 200) {
    const el = rng() < 0.2 ? pick(rng, V.filter((v) => v[0] !== "u" && v[0] !== "o")) : cv();
    const cap2 = el[0].toUpperCase() + el.slice(1);
    if (!mk.has(cap2) && !/[aeiou]{3}/.test(el)) {
      mk.add(cap2);
      starts.push(cap2);
    }
  }
  guard = 0;
  while (middles.length < 8 && guard++ < 200) {
    const el = cv();
    if (!mk.has(el) && !el.endsWith("u")) {
      mk.add(el);
      middles.push(el);
    }
  }
  guard = 0;
  while (ends.length < 5 && guard++ < 200) {
    const coda = rng() < 0.4 ? pick(rng, ["n", "r", "l", "th", "s"]) : "";
    const el = "-" + cv() + coda;
    if (!mk.has(el)) {
      mk.add(el);
      ends.push(el);
    }
  }
  return { start: starts, middle: middles, end: ends };
}
function samplePackElements(rng, mood) {
  const p = PHONETIC_PACKS[mood];
  return {
    start: sample(rng, p.start, 10),
    middle: sample(rng, p.middle, 8),
    end: sample(rng, p.end, 5)
  };
}
var ENV_DEFAULT_PACK = {
  desert: "desert",
  mountain: "mountain",
  forest: "forest",
  coastal: "seafaring",
  urban: "mercantile"
};
function seedCulture(traits) {
  var _a, _b;
  const givenName = ((_a = traits.name) == null ? void 0 : _a.trim()) || "";
  const seed = (_b = traits.seed) != null ? _b : `${givenName || "culture"}::${Date.now().toString(36)}`;
  const rng = rngFrom(seed + "::elements");
  const elements = traits.familiarity === "alien" ? buildProceduralElements(rng, traits.mood) : samplePackElements(rng, traits.mood);
  const syllableRange = traits.register === "ancient" ? [3, 5] : traits.register === "modern" ? [2, 3] : [2, 4];
  const culture = {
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
    defaultGeneration: "mixed"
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
function mintForm(culture, concept, existing) {
  const rng = rngFrom(`${culture.seed}::mint::${concept}`);
  const { start, middle, end } = culture.elements;
  for (let attempt = 0; attempt < 14; attempt++) {
    const long = attempt >= 8;
    let form = pick(rng, start).toLowerCase();
    if (rng() < (long ? 0.9 : 0.35)) form += pick(rng, middle);
    if (rng() < 0.5) form += pick(rng, end).replace(/^-/, "");
    form = form.replace(/[aeiou]{3,}/g, (m) => m.slice(0, 2));
    if (form.length < 3 || form.length > 9) continue;
    if (existing.every((f) => levenshtein(form, f) >= 2)) return form;
  }
  return pick(rng, start).toLowerCase() + pick(rng, middle) + pick(rng, end).replace(/^-/, "");
}
function applySemanticPacks(culture, packNames) {
  const applied = ["core", ...packNames.filter((p) => p !== "core" && SEMANTIC_PACKS[p])];
  culture.appliedPacks = applied;
  const weightOf = /* @__PURE__ */ new Map();
  for (const packName of applied) {
    for (const { concept, tags } of SEMANTIC_PACKS[packName].concepts) {
      const cur = weightOf.get(concept);
      if (cur) cur.w = Math.min(3, cur.w + 1);
      else weightOf.set(concept, { w: 1, origin: packName, tags });
    }
  }
  const existingByMeaning = new Map(culture.roots.map((r) => [r.meaning, r]));
  const forms = culture.roots.map((r) => r.form);
  const roots = [];
  for (const [meaning, { w, origin, tags }] of weightOf) {
    const prior = existingByMeaning.get(meaning);
    if (prior) {
      prior.weight = prior.weight === 0.5 ? 0.5 : w;
      prior.tags = tags;
      roots.push(prior);
      continue;
    }
    const form = mintForm(culture, meaning, forms);
    forms.push(form);
    roots.push({ form, meaning, origin, weight: w, tags });
  }
  culture.roots = roots;
}
function weightLabel(w) {
  return w >= 3 ? "dominant" : w >= 2 ? "common" : w >= 1 ? "normal" : "rare";
}
var TAG_TO_CONCEPTS = /* @__PURE__ */ new Map();
var CONCEPT_TAGS = /* @__PURE__ */ new Map();
var CONCEPT_ORIGIN = /* @__PURE__ */ new Map();
var ALL_CONCEPTS = /* @__PURE__ */ new Set();
for (const [packName, pack] of Object.entries(SEMANTIC_PACKS)) {
  for (const { concept, tags } of pack.concepts) {
    ALL_CONCEPTS.add(concept);
    if (!CONCEPT_TAGS.has(concept)) {
      CONCEPT_TAGS.set(concept, tags);
      CONCEPT_ORIGIN.set(concept, packName);
    }
    for (const t of tags) {
      if (!TAG_TO_CONCEPTS.has(t)) TAG_TO_CONCEPTS.set(t, /* @__PURE__ */ new Set());
      TAG_TO_CONCEPTS.get(t).add(concept);
    }
  }
}
function resolveTokens(tokens) {
  const out = /* @__PURE__ */ new Set();
  for (const t of tokens) {
    if (SEMANTIC_PACKS[t]) {
      for (const c of SEMANTIC_PACKS[t].concepts) out.add(c.concept);
    } else if (TAG_TO_CONCEPTS.has(t)) {
      for (const c of TAG_TO_CONCEPTS.get(t)) out.add(c);
    } else if (ALL_CONCEPTS.has(t)) out.add(t);
  }
  return out;
}
function policyPool(policy) {
  var _a, _b, _c;
  const inc = [...(_a = policy.favour) != null ? _a : [], ...(_b = policy.lock) != null ? _b : []];
  const pool = inc.length ? resolveTokens(inc) : /* @__PURE__ */ new Set();
  if ((_c = policy.exclude) == null ? void 0 : _c.length) {
    for (const c of resolveTokens(policy.exclude)) pool.delete(c);
  }
  return pool;
}
function endingLeanScore(end, lean) {
  const core = end.replace(/^-/, "").toLowerCase();
  if (!core) return 0;
  const last = core[core.length - 1];
  const softFinal = "aeioulrnmy".includes(last);
  const hardFinal = "ktdgbpr".includes(last);
  switch (lean) {
    case "soft":
      return softFinal ? 3 : 0;
    case "hard":
      return hardFinal ? 3 : softFinal ? 0 : 1;
    case "long":
      return core.length >= 4 ? 3 : core.length >= 3 ? 1 : 0;
    case "short":
      return core.length <= 3 ? 3 : 0;
    case "exotic":
      return /[zxqjw]/.test(core) ? 3 : /y/.test(core) ? 1 : 0;
  }
}
function generateClassEndings(culture, lean, count = 4, salt = "") {
  var _a, _b;
  const rng = rngFrom(`${culture.seed}::class-ends::${lean}::${salt}`);
  const pool = [...culture.elements.end];
  for (const e of (_b = (_a = PHONETIC_PACKS[culture.mood]) == null ? void 0 : _a.end) != null ? _b : []) {
    if (!pool.some((p) => p.toLowerCase() === e.toLowerCase())) pool.push(e);
  }
  const cons = [...new Set(
    [...culture.elements.start, ...culture.elements.middle].join("").toLowerCase().replace(/[^bcdfghjklmnpqrstvwxyz]/g, "").split("")
  )].filter((c) => c.length === 1);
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
  const scored = pool.map((e) => ({ e, s: endingLeanScore(e, lean) + rng() })).sort((a, b) => b.s - a.s);
  const picked = [];
  for (const { e } of scored) {
    if (picked.length >= count) break;
    const norm = e.startsWith("-") ? e : `-${e}`;
    if (!picked.some((p) => p.toLowerCase() === norm.toLowerCase())) picked.push(norm);
  }
  while (picked.length < Math.min(count, culture.elements.end.length)) {
    const e = culture.elements.end[picked.length % culture.elements.end.length];
    if (!picked.some((p) => p.toLowerCase() === e.toLowerCase())) picked.push(e);
  }
  return picked;
}
function resolveClassEndings(culture, cls, seen = /* @__PURE__ */ new Set()) {
  var _a, _b;
  if (seen.has(cls.id)) return culture.elements.end;
  seen.add(cls.id);
  if (cls.endingSource === "inherit" && cls.inheritFrom) {
    const parent = (_a = culture.classes) == null ? void 0 : _a.find((c) => c.id === cls.inheritFrom);
    if (parent) return resolveClassEndings(culture, parent, seen);
  }
  if ((_b = cls.endings) == null ? void 0 : _b.length) return cls.endings;
  return culture.elements.end;
}
function resolveRootPool(culture, policy) {
  var _a;
  const expand = (token) => {
    var _a2;
    const concepts = /* @__PURE__ */ new Set();
    const pack = SEMANTIC_PACKS[token];
    if (pack) for (const { concept } of pack.concepts) concepts.add(concept);
    const tagged = TAG_TO_CONCEPTS.get(token);
    if (tagged) for (const c of tagged) concepts.add(c);
    for (const r of culture.roots) {
      if (((_a2 = r.tags) == null ? void 0 : _a2.includes(token)) || r.meaning === token) concepts.add(r.meaning);
    }
    if (ALL_CONCEPTS.has(token)) concepts.add(token);
    return concepts;
  };
  const included = /* @__PURE__ */ new Set();
  for (const t of policy.include) for (const c of expand(t)) included.add(c);
  for (const t of (_a = policy.exclude) != null ? _a : []) for (const c of expand(t)) included.delete(c);
  if (policy.mode === "lock") {
    const locked = culture.roots.filter((r) => included.has(r.meaning));
    if (locked.length < 2) {
      const favoured2 = culture.roots.map(
        (r) => included.has(r.meaning) ? { ...r, weight: Math.min(3, r.weight + 1) } : { ...r }
      );
      return { roots: favoured2, fellBack: true };
    }
    return { roots: locked, fellBack: false };
  }
  const favoured = culture.roots.map(
    (r) => included.has(r.meaning) ? { ...r, weight: Math.min(3, r.weight + 1) } : { ...r }
  );
  return { roots: favoured, fellBack: false };
}
function seedGenderClasses(culture) {
  if (culture.gendered === void 0) culture.gendered = true;
  culture.classes = [
    {
      id: "feminine",
      label: "feminine",
      kind: "gender",
      endingSource: "generate",
      endings: generateClassEndings(culture, "soft", 4, "feminine"),
      rootPolicy: { mode: "favour", include: ["flora", "hearth", "virtue"], exclude: ["tree"] },
      generation: "mixed"
    },
    {
      id: "masculine",
      label: "masculine",
      kind: "gender",
      endingSource: "generate",
      endings: generateClassEndings(culture, "hard", 4, "masculine"),
      rootPolicy: { mode: "favour", include: ["forest", "sea", "strength"] },
      generation: "mixed"
    },
    {
      id: "neutral",
      label: "neutral",
      kind: "gender",
      endingSource: "generate",
      endings: culture.elements.end.slice()
    }
  ];
}
function ensureCultureClasses(culture) {
  var _a;
  let changed = false;
  if (culture.defaultGeneration === void 0) {
    culture.defaultGeneration = "mixed";
    changed = true;
  }
  if ((_a = culture.classes) == null ? void 0 : _a.length) {
    if (culture.gendered === void 0) culture.gendered = true;
    return changed;
  }
  seedGenderClasses(culture);
  return true;
}
function visibleClasses(culture) {
  var _a;
  ensureCultureClasses(culture);
  const all = (_a = culture.classes) != null ? _a : [];
  if (culture.gendered === false) {
    return all.filter((c) => !(c.kind === "gender" && (c.id === "feminine" || c.id === "masculine")));
  }
  return all;
}
function slugClassId(label, culture) {
  var _a;
  let base = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "class";
  let id = base;
  let n = 2;
  while ((_a = culture.classes) == null ? void 0 : _a.some((c) => c.id === id)) {
    id = `${base}-${n++}`;
  }
  return id;
}
function addClass(culture, label, lean = "soft") {
  ensureCultureClasses(culture);
  const id = slugClassId(label, culture);
  const cls = {
    id,
    label: label.trim() || id,
    kind: "class",
    endingSource: "generate",
    endings: generateClassEndings(culture, lean, 4, id),
    generation: "mixed"
  };
  culture.classes.push(cls);
  return cls;
}
function editClass(culture, id, patch) {
  var _a;
  ensureCultureClasses(culture);
  const cls = (_a = culture.classes) == null ? void 0 : _a.find((c) => c.id === id);
  if (!cls) return null;
  const { id: _ignore, ...rest } = patch;
  void _ignore;
  Object.assign(cls, rest);
  return cls;
}
function removeClass(culture, id) {
  if (!culture.classes) return false;
  const before = culture.classes.length;
  culture.classes = culture.classes.filter((c) => c.id !== id);
  for (const c of culture.classes) {
    if (c.inheritFrom === id) {
      c.inheritFrom = void 0;
      if (c.endingSource === "inherit") {
        c.endingSource = "generate";
        c.endings = generateClassEndings(culture, "soft", 4, c.id);
      }
    }
  }
  return culture.classes.length < before;
}
function regenerateClassEndings(culture, id, lean) {
  var _a;
  const cls = (_a = culture.classes) == null ? void 0 : _a.find((c) => c.id === id);
  if (!cls) return null;
  cls.endingSource = "generate";
  cls.inheritFrom = void 0;
  cls.endings = generateClassEndings(culture, lean, 4, `${id}::${Date.now().toString(36)}`);
  return cls;
}
function classSpecimens(culture, classId, n = 2) {
  return generateBatch(culture, "personal", n, void 0, classId, rngFrom(`${culture.seed}::class-sample::${classId}`)).map((g) => g.gloss ? `${g.name} (${g.gloss})` : g.name);
}
function pickFrom(rng, set) {
  return pick(rng, [...set].sort());
}
function ensureConceptsMinted(culture, concepts) {
  var _a, _b;
  const existingByMeaning = new Map(culture.roots.map((r) => [r.meaning, r]));
  const forms = culture.roots.map((r) => r.form);
  let added = false;
  for (const concept of concepts) {
    if (existingByMeaning.has(concept)) continue;
    const form = mintForm(culture, concept, forms);
    forms.push(form);
    const root = {
      form,
      meaning: concept,
      origin: (_a = CONCEPT_ORIGIN.get(concept)) != null ? _a : "tradition",
      weight: 1,
      tags: (_b = CONCEPT_TAGS.get(concept)) != null ? _b : []
    };
    culture.roots.push(root);
    existingByMeaning.set(concept, root);
    added = true;
  }
  return added;
}
function formOf(culture, concept) {
  const r = culture.roots.find((r2) => r2.meaning === concept);
  return r ? r.form : mintForm(culture, concept, culture.roots.map((r2) => r2.form));
}
function intersectSets(a, b) {
  const out = /* @__PURE__ */ new Set();
  for (const x of a) if (b.has(x)) out.add(x);
  return out;
}
function weightedPatternType(rng, patterns) {
  const total = patterns.reduce((t, p) => t + p.weight, 0);
  let x = rng() * total;
  for (const p of patterns) {
    x -= p.weight;
    if (x <= 0) return p.type;
  }
  return patterns[patterns.length - 1].type;
}
function traditionGenderPool(tradition, gender, content) {
  var _a, _b;
  const themes = (_b = (_a = tradition.genders[gender]) == null ? void 0 : _a.themes) != null ? _b : [];
  const resolved = themes.length ? resolveTokens(themes) : /* @__PURE__ */ new Set();
  return resolved.size > 0 ? resolved : content;
}
function buildGiven(rng, culture, tradition, content, gender) {
  var _a;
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
      gloss: `${c1}-${c2}`
    };
  }
  if (type === "theophoric" && ((_a = tradition.particles) == null ? void 0 : _a.theophoric)) {
    const sacBase = resolveTokens(["sacred", "celestial"]);
    const sacIntersect = intersectSets(sacBase, content);
    const sac = sacIntersect.size > 0 ? sacIntersect : resolveTokens(["sacred"]);
    const s = pickFrom(rng, sac);
    const relations = tradition.particles.theophoric.relations;
    const rk = pick(rng, Object.keys(relations));
    const f2 = formOf(culture, s);
    return {
      headWord: cap(f2) + relations[rk],
      parts: [{ slot: "start", element: f2 }, { slot: "end", element: "-" + relations[rk] }],
      gloss: `${s}-${rk}`
    };
  }
  const c = pickFrom(rng, gp);
  const f = formOf(culture, c);
  return { headWord: cap(f), parts: [{ slot: "start", element: f }], gloss: c };
}
function buildHouseWord(rng, culture, content, type, hpart) {
  var _a, _b, _c;
  if (type === "clan" || type === "clan-patronymic") {
    const c2 = pickFrom(rng, content);
    const f2 = formOf(culture, c2);
    const prefix = (_a = hpart.prefix) != null ? _a : "Mac";
    const text2 = prefix + cap(f2);
    return { text: text2, headWord: text2, parts: [{ slot: "start", element: prefix }, { slot: "end", element: "-" + f2 }] };
  }
  if (type === "occupational") {
    const craft = resolveTokens(["craft", "trade"]);
    const pool = craft.size > 0 ? craft : content;
    const c2 = pickFrom(rng, pool);
    const f2 = formOf(culture, c2);
    const affix2 = ((_b = hpart.affix) != null ? _b : "").replace(/^-/, "");
    const text2 = cap(f2) + affix2;
    const parts2 = affix2 ? [{ slot: "start", element: f2 }, { slot: "end", element: "-" + affix2 }] : [{ slot: "start", element: f2 }];
    return { text: text2, headWord: text2, parts: parts2 };
  }
  if (type === "locative") {
    const c2 = pickFrom(rng, content);
    const f2 = formOf(culture, c2);
    const text2 = "of " + cap(f2);
    return { text: text2, headWord: cap(f2), parts: [{ slot: "start", element: f2 }] };
  }
  const c = pickFrom(rng, content);
  const f = formOf(culture, c);
  const affix = ((_c = hpart.affix) != null ? _c : "").replace(/^-/, "");
  const text = cap(f) + affix;
  const parts = affix ? [{ slot: "start", element: f }, { slot: "end", element: "-" + affix }] : [{ slot: "start", element: f }];
  return { text, headWord: text, parts };
}
function buildSurname(rng, culture, tradition, content, gender) {
  var _a, _b, _c, _d;
  const genderProfile = tradition.genders[gender];
  const affix = genderProfile == null ? void 0 : genderProfile.patronymicAffix;
  if (affix && ((_a = tradition.particles) == null ? void 0 : _a.patronymic)) {
    const parentConcept = pickFrom(rng, content);
    const parentForm = formOf(culture, parentConcept);
    if (affix.startsWith("-")) {
      const genitive = (_b = tradition.particles.patronymic.genitive) != null ? _b : "";
      const text = cap(parentForm) + genitive + affix.slice(1);
      return { text };
    }
    return { text: affix + " " + cap(parentForm) };
  }
  const housePatterns = tradition.patterns.house.length ? tradition.patterns.house : [{ type: "founder-line", weight: 1 }];
  const type = housePatterns[0].type;
  const hpart = (_d = (_c = tradition.particles) == null ? void 0 : _c.house) != null ? _d : {};
  return buildHouseWord(rng, culture, content, type, hpart);
}
function buildTraditionPersonal(rng, culture, tradition, gender) {
  var _a, _b, _c, _d;
  const content = policyPool(tradition.contentPolicy);
  const given = buildGiven(rng, culture, tradition, content, gender);
  const words = [given.headWord];
  if (rng() < ((_a = tradition.surnameRate) != null ? _a : 0)) {
    words.push(buildSurname(rng, culture, tradition, content, gender).text);
  }
  if (tradition.patterns.personal.some((p) => p.type === "epithet") && rng() < 0.4) {
    const article = (_d = (_c = (_b = tradition.particles) == null ? void 0 : _b.epithet) == null ? void 0 : _c.article) != null ? _d : "";
    const traitBase = resolveTokens(["light", "beast", "virtue", "strength"]);
    const traitIntersect = intersectSets(traitBase, content);
    const traitPool = traitIntersect.size > 0 ? traitIntersect : content;
    const c = pickFrom(rng, traitPool);
    const traitCap = cap(formOf(culture, c));
    words.push((article + " " + traitCap).trim());
  }
  return { name: words.join(" "), headWord: given.headWord, parts: given.parts, gloss: given.gloss };
}
function applyGeneric(baseForm, g) {
  const s = g.position === "suffix" ? cap(baseForm) + g.form : cap(g.form) + baseForm.toLowerCase();
  return s.length ? s[0].toUpperCase() + s.slice(1) : s;
}
function buildTraditionPlace(rng, culture, tradition, placeType) {
  var _a;
  const content = policyPool(tradition.contentPolicy);
  const genericsKey = placeType === "feature" || placeType === "settlement" ? placeType : null;
  const gens = genericsKey ? (_a = tradition.toponymicGenerics) == null ? void 0 : _a[genericsKey] : void 0;
  if (gens && gens.length > 0) {
    const g = pick(rng, gens);
    const baseConcept2 = pickFrom(rng, content);
    const baseForm2 = formOf(culture, baseConcept2);
    const name2 = applyGeneric(baseForm2, g);
    const parts = g.position === "suffix" ? [{ slot: "start", element: baseForm2 }, { slot: "end", element: "-" + g.form }] : [{ slot: "start", element: g.form }, { slot: "end", element: "-" + baseForm2 }];
    return { name: name2, headWord: name2, parts, gloss: `${baseConcept2} + '${g.form}' (${g.meaning})` };
  }
  const baseConcept = pickFrom(rng, content);
  const baseForm = formOf(culture, baseConcept);
  const name = cap(baseForm);
  return { name, headWord: name, parts: [{ slot: "start", element: baseForm }], gloss: baseConcept };
}
function buildTraditionHouse(rng, culture, tradition) {
  var _a, _b;
  const content = policyPool(tradition.contentPolicy);
  const housePatterns = tradition.patterns.house.length ? tradition.patterns.house : [{ type: "founder-line", weight: 1 }];
  const type = housePatterns[0].type;
  const hpart = (_b = (_a = tradition.particles) == null ? void 0 : _a.house) != null ? _b : {};
  const h = buildHouseWord(rng, culture, content, type, hpart);
  return { name: h.text, headWord: h.headWord, parts: h.parts, gloss: type };
}
function traditionConceptUniverse(tradition) {
  var _a;
  const out = policyPool(tradition.contentPolicy);
  for (const g of Object.values(tradition.genders)) {
    if ((_a = g == null ? void 0 : g.themes) == null ? void 0 : _a.length) for (const c of resolveTokens(g.themes)) out.add(c);
  }
  for (const c of resolveTokens(["sacred", "celestial"])) out.add(c);
  for (const c of resolveTokens(["light", "beast", "virtue", "strength"])) out.add(c);
  return out;
}
function generateTraditionBatch(culture, tradition, category, count, gender = "neutral", placeType = "settlement", rng = rngFrom(`${culture.seed}::tradition-batch::${Date.now()}::${Math.random()}`)) {
  ensureConceptsMinted(culture, traditionConceptUniverse(tradition));
  const out = [];
  const session = /* @__PURE__ */ new Set();
  let attempts = 0;
  while (out.length < count && attempts++ < count * 40) {
    const built = category === "personal" ? buildTraditionPersonal(rng, culture, tradition, gender) : category === "place" ? buildTraditionPlace(rng, culture, tradition, placeType) : buildTraditionHouse(rng, culture, tradition);
    if (session.has(built.name.toLowerCase())) continue;
    const gate = gateName(built.headWord, culture, built.parts, session);
    if (!gate.pass) continue;
    session.add(built.name.toLowerCase());
    out.push({
      name: built.name,
      pronunciation: pronounce(built.headWord, culture.stress),
      parts: built.parts,
      category,
      gloss: built.gloss
    });
  }
  return out;
}
function assemble(rng, culture, category, opts = {}) {
  var _a;
  const { start, middle } = culture.elements;
  const endPool = ((_a = opts.ends) == null ? void 0 : _a.length) ? opts.ends : culture.elements.end;
  const parts = [];
  const s = pick(rng, start);
  parts.push({ slot: "start", element: s });
  let body = s;
  let middleChance = culture.middleChance;
  if (opts.lengthLean) middleChance = Math.max(0, Math.min(1, middleChance + opts.lengthLean * 0.25));
  const middles = category === "house" || category === "title" ? rng() < 0.5 ? 2 : 1 : category === "place" ? 1 : rng() < middleChance ? 1 : 0;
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
function weightedRoot(rng, roots, exclude = []) {
  let pool = roots.filter((r) => !exclude.some((x2) => x2.meaning === r.meaning));
  if (pool.length === 0) pool = roots.slice();
  const short = pool.filter((r) => syllabify(r.form).length <= 2);
  if (short.length >= 6) pool = short;
  const total = pool.reduce((t, r) => t + r.weight, 0);
  let x = rng() * total;
  for (const r of pool) {
    x -= r.weight;
    if (x <= 0) return r;
  }
  return pool[pool.length - 1];
}
function joinForms(rng, left, right) {
  let a = left, b = right;
  const aEndsVowel = isVowel(a[a.length - 1], 1);
  const bStartsVowel = isVowel(b[0], 0);
  if (aEndsVowel && bStartsVowel) b = pick(rng, ["n", "r", "l"]) + b;
  if (!aEndsVowel && !bStartsVowel && !SONORANTS.has(a[a.length - 1])) a = a + pick(rng, ["a", "o", "e"]);
  return a + b;
}
function pickRootCount(rng, register) {
  const r = rng();
  if (register === "modern") return r < 0.7 ? 1 : 2;
  if (register === "ancient") return r < 0.25 ? 1 : r < 0.9 ? 2 : 3;
  return r < 0.45 ? 1 : 2;
}
function categoryRootBias(category) {
  if (category === "place") return { mode: "favour", include: ["place", "water", "earth", "forest", "river", "mountain", "sea", "stone"] };
  if (category === "house") return { mode: "favour", include: ["kin", "rank", "virtue", "home", "hearth"] };
  if (category === "title") return { mode: "favour", include: ["rank", "virtue", "war", "strength"] };
  return void 0;
}
function assembleMeaning(rng, culture, opts = {}) {
  var _a, _b, _c;
  const pool = ((_a = opts.roots) == null ? void 0 : _a.length) ? opts.roots : culture.roots;
  const n = Math.min(pickRootCount(rng, culture.register), Math.max(1, pool.length));
  const picked = [];
  for (let i = 0; i < n; i++) {
    const r = weightedRoot(rng, pool, picked);
    picked.push(r);
  }
  const compound = picked.length >= 2;
  const clipStem = (form, maxSyl) => {
    const syls = syllabify(form.toLowerCase());
    return syls.slice(0, maxSyl).join("") || form.toLowerCase();
  };
  const headStem = compound ? clipStem(picked[0].form, 2) : picked[0].form.toLowerCase();
  let body = headStem;
  const parts = [
    { slot: "start", element: compound ? cap(headStem) : picked[0].form }
  ];
  for (let i = 1; i < picked.length; i++) {
    const isLast = i === picked.length - 1;
    let stem = clipStem(picked[i].form, 1);
    for (let k = Math.min(3, stem.length - 1); k >= 2; k--) {
      if (body.slice(-k) === stem.slice(0, k)) {
        stem = stem.slice(k);
        break;
      }
    }
    if (!stem) stem = clipStem(picked[i].form, 1);
    body = joinForms(rng, body, stem);
    parts.push({ slot: isLast && !((_b = opts.ends) == null ? void 0 : _b.length) ? "end" : "middle", element: stem });
  }
  const endPool = ((_c = opts.ends) == null ? void 0 : _c.length) ? opts.ends : culture.elements.end;
  const endEl = pick(rng, endPool);
  let endCore = endEl.replace(/^-/, "").toLowerCase();
  const bodyEndsVowel = isVowel(body[body.length - 1], 1);
  const endStartsVowel = isVowel(endCore[0], 0);
  if (bodyEndsVowel && endStartsVowel) {
    endCore = endCore.replace(/^[aeiouy]+/, "") || endCore;
    if (isVowel(endCore[0], 0)) endCore = pick(rng, ["n", "r", "l"]) + endCore;
  } else if (!bodyEndsVowel && !endStartsVowel && !SONORANTS.has(body[body.length - 1])) {
    body = body + pick(rng, ["a", "o", "e"]);
  }
  if (opts.lengthLean && opts.lengthLean > 0 && rng() < opts.lengthLean * 0.4 && culture.elements.middle.length) {
    const m = pick(rng, culture.elements.middle).toLowerCase();
    body = joinForms(rng, body, m);
    parts.push({ slot: "middle", element: m });
  }
  body = body + endCore;
  parts.push({ slot: "end", element: endEl.startsWith("-") ? endEl : `-${endCore}` });
  const name = body[0].toUpperCase() + body.slice(1);
  const gloss = picked.map((r) => r.meaning).join(" + ");
  return {
    name,
    gloss,
    parts,
    roots: picked.map((r) => ({ form: r.form, meaning: r.meaning }))
  };
}
function generateBatch(culture, category, count, mode, classNameOrRng, rngArg) {
  var _a, _b, _c, _d;
  let className;
  let rng;
  if (typeof classNameOrRng === "function") {
    rng = classNameOrRng;
  } else {
    className = classNameOrRng != null ? classNameOrRng : void 0;
    rng = rngArg != null ? rngArg : rngFrom(`${culture.seed}::batch::${Date.now()}::${Math.random()}`);
  }
  const cls = category === "personal" && className ? (_a = culture.classes) == null ? void 0 : _a.find((c) => c.id === className) : void 0;
  const ends = cls ? resolveClassEndings(culture, cls) : culture.elements.end;
  let modePref = (_d = (_c = (_b = cls == null ? void 0 : cls.generation) != null ? _b : mode) != null ? _c : culture.defaultGeneration) != null ? _d : "mixed";
  let rootPool = culture.roots;
  if (cls == null ? void 0 : cls.rootPolicy) {
    rootPool = resolveRootPool(culture, cls.rootPolicy).roots;
  } else {
    const bias = categoryRootBias(category);
    if (bias) rootPool = resolveRootPool(culture, bias).roots;
  }
  const out = [];
  const session = /* @__PURE__ */ new Set();
  let attempts = 0;
  while (out.length < count && attempts++ < count * 40) {
    let nameMode = modePref === "mixed" ? rng() < 0.7 ? "meaning" : "sound" : modePref === "meaning" ? "meaning" : "sound";
    const useMeaning = nameMode === "meaning" && rootPool.length >= 1;
    if (useMeaning) {
      const built = assembleMeaning(rng, culture, {
        roots: rootPool,
        ends,
        lengthLean: cls == null ? void 0 : cls.lengthLean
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
        className: cls == null ? void 0 : cls.id
      });
    } else {
      const built = assemble(rng, culture, category, { ends, lengthLean: cls == null ? void 0 : cls.lengthLean });
      const gate = gateName(built.name, culture, built.parts, session);
      if (!gate.pass) continue;
      session.add(built.name.toLowerCase());
      out.push({
        name: built.name,
        pronunciation: pronounce(built.name, culture.stress),
        parts: built.parts,
        category,
        className: cls == null ? void 0 : cls.id
      });
    }
  }
  return out;
}
function segmentPastedName(raw) {
  const w = raw.trim().toLowerCase().replace(/[^a-z]/g, "");
  if (w.length < 3) return null;
  const sylls = syllabify(w);
  if (sylls.length === 1) {
    const m = w.match(/^([^aeiou]*[aeiouy]+)(.*)$/);
    if (!m || !m[2]) return null;
    return { start: cap(m[1]), middles: [], end: "-" + m[2].replace(/^([aeiouy])/, "n$1") };
  }
  let start = sylls[0];
  while (start.length > 1 && !isVowel(start[start.length - 1], 1) && !SONORANTS.has(start[start.length - 1])) {
    start = start.slice(0, -1);
  }
  let rest = w.slice(start.length);
  let end = sylls[sylls.length - 1];
  if (isVowel(end[0], 0)) {
    const prev = rest.slice(0, rest.length - end.length);
    if (prev.length > 0) end = prev[prev.length - 1] + end;
  }
  const middleRaw = rest.slice(0, Math.max(0, rest.length - end.length));
  const middles = [];
  if (middleRaw.length >= 2 && !isVowel(middleRaw[0], 0)) middles.push(middleRaw);
  return { start: cap(start), middles, end: "-" + end };
}
var cap = (s) => s[0].toUpperCase() + s.slice(1);
function bigrams(s) {
  const out = /* @__PURE__ */ new Set();
  for (let i = 0; i < s.length - 1; i++) out.add(s.slice(i, i + 2));
  return out;
}
function detectMood(names) {
  const userGrams = bigrams(names.join("").toLowerCase());
  let best = "soft", bestScore = -1;
  for (const mood of Object.keys(PHONETIC_PACKS)) {
    const p = PHONETIC_PACKS[mood];
    const packGrams = bigrams([...p.start, ...p.middle, ...p.end].join("").toLowerCase().replace(/-/g, ""));
    let overlap = 0;
    for (const g of userGrams) if (packGrams.has(g)) overlap++;
    const score = overlap / Math.max(1, userGrams.size);
    if (score > bestScore) {
      bestScore = score;
      best = mood;
    }
  }
  return best;
}
function reverseSeedCulture(cultureName, pastedNames, packsOrTraits = []) {
  var _a, _b, _c, _d;
  const traits = Array.isArray(packsOrTraits) ? { packs: packsOrTraits } : packsOrTraits;
  const cleaned = pastedNames.map((n) => n.trim()).filter((n) => n.length >= 3);
  const mood = (_a = traits.mood) != null ? _a : detectMood(cleaned);
  const segments = cleaned.map(segmentPastedName).filter((s) => s !== null);
  const seed = `${cultureName}::from::${cleaned.join("+").toLowerCase()}`;
  const rng = rngFrom(seed + "::backfill");
  const pack = PHONETIC_PACKS[mood];
  const starts = [], middles = [], ends = [];
  for (const seg of segments) {
    for (let k = 0; k < 3; k++) {
      starts.push(seg.start);
      for (const m of seg.middles) middles.push(m);
      ends.push(seg.end);
    }
  }
  for (const el of sample(rng, pack.start, 6)) if (!starts.some((s) => s.toLowerCase() === el.toLowerCase())) starts.push(el);
  for (const el of sample(rng, pack.middle, 5)) if (!middles.some((m) => m.toLowerCase() === el.toLowerCase())) middles.push(el);
  for (const el of sample(rng, pack.end, Math.max(2, 4 - new Set(ends).size))) if (!ends.some((e) => e.toLowerCase() === el.toLowerCase())) ends.push(el);
  if (middles.length === 0) middles.push(...sample(rng, pack.middle, 5));
  const syllCounts = cleaned.map((n) => syllabify(n).length);
  const lo = Math.max(2, Math.min(...syllCounts) - 0);
  const hi = Math.min(5, Math.max(...syllCounts) + 1);
  const register = (_b = traits.register) != null ? _b : "balanced";
  const syllableRange = register === "ancient" ? [3, 5] : register === "modern" ? [2, 3] : [lo, Math.max(lo, hi)];
  const env = !traits.environment || traits.environment === "none" ? "\u2014" : traits.environment;
  const culture = {
    id: seed,
    name: cultureName,
    seed,
    mood,
    register,
    familiarity: (_c = traits.familiarity) != null ? _c : "familiar",
    environment: env,
    elements: { start: starts, middle: middles, end: ends },
    middleChance: syllCounts.some((c) => c >= 3) ? 0.5 : 0.3,
    syllableRange,
    stress: mood === "grand" || register === "ancient" ? "penult" : "initial",
    roots: [],
    appliedPacks: [],
    registry: cleaned.map((n) => n.toLowerCase()),
    // their names are already taken
    fromNames: cleaned,
    summary: "",
    defaultGeneration: "mixed"
  };
  if (traits.traditionId && NAMING_TRADITIONS[traits.traditionId]) culture.traditionId = traits.traditionId;
  const semanticPacks = new Set((_d = traits.packs) != null ? _d : []);
  const envPack = ENV_DEFAULT_PACK[env];
  if (envPack) semanticPacks.add(envPack);
  applySemanticPacks(culture, [...semanticPacks]);
  seedGenderClasses(culture);
  refreshSamples(culture);
  culture.summary = oneBreath(culture);
  return culture;
}
function isRomanisedName(raw) {
  const letters = raw.trim().replace(/[\s\-'.]/g, "");
  return letters.length >= 3 && /^[A-Za-z]+$/.test(letters);
}
function parseImportInput(raw) {
  var _a, _b, _c;
  const rejected = [];
  const seen = /* @__PURE__ */ new Set();
  const candidates = [];
  const STOP = /* @__PURE__ */ new Set([
    "the",
    "and",
    "or",
    "of",
    "a",
    "an",
    "to",
    "in",
    "on",
    "by",
    "for",
    "was",
    "were",
    "are",
    "is",
    "be",
    "called",
    "named",
    "with",
    "from",
    "that",
    "this",
    "their",
    "his",
    "her",
    "she",
    "he",
    "they",
    "who",
    "whom",
    "which",
    "into",
    "onto",
    "over",
    "under"
  ]);
  const push = (token) => {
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
  if (/[,;\n|/]/.test(raw)) {
    for (const part of raw.split(/[,;\n|/]+/)) push(part);
  } else {
    const caps = (_a = raw.match(/\b[A-Z][A-Za-z'-]{2,}\b/g)) != null ? _a : [];
    const nameLike = caps.filter((w) => !STOP.has(w.toLowerCase()));
    if (nameLike.length >= 1) {
      for (const w of nameLike) push(w);
    } else {
      const words = (_b = raw.match(/[A-Za-z][A-Za-z'-]{2,}/g)) != null ? _b : [];
      for (const w of words) {
        if (!STOP.has(w.toLowerCase())) push(w);
      }
      if (candidates.length === 0 && raw.trim()) push(raw.trim());
    }
    const nonLatin = (_c = raw.match(/[^\s,;|/]+/g)) != null ? _c : [];
    for (const tok of nonLatin) {
      if (/[^\p{ASCII}]/u.test(tok)) push(tok);
    }
  }
  return { candidates, rejected };
}
function importNames(culture, raw) {
  var _a;
  const { candidates, rejected } = parseImportInput(raw);
  const added = { start: [], middle: [], end: [] };
  const accepted = [];
  let segmented = 0;
  const capCount = (list, el) => list.filter((x) => x.toLowerCase() === el.toLowerCase()).length;
  const pushCapped = (list, el, times = 3) => {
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
    if (!culture.importedNames.some((n) => n.toLowerCase() === key)) culture.importedNames.push(name);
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
  const importedEnds = [...new Set(added.end)];
  if (importedEnds.length > 0) {
    const counts = /* @__PURE__ */ new Map();
    for (const e of culture.elements.end) counts.set(e, ((_a = counts.get(e)) != null ? _a : 0) + 1);
    const rest = [...counts.keys()].filter((e) => !importedEnds.some((s) => s.toLowerCase() === e.toLowerCase())).sort((x, y) => {
      var _a2, _b;
      return ((_a2 = counts.get(y)) != null ? _a2 : 0) - ((_b = counts.get(x)) != null ? _b : 0);
    });
    const keep = [...importedEnds, ...rest].slice(0, 6);
    culture.elements.end = culture.elements.end.filter(
      (e) => keep.some((k) => k.toLowerCase() === e.toLowerCase())
    );
    for (const s of importedEnds) {
      if (capCount(culture.elements.end, s) < 2) culture.elements.end.push(s);
      if (capCount(culture.elements.end, s) < 2) culture.elements.end.push(s);
    }
  }
  if (accepted.length >= 2) {
    const sylls = accepted.map((n) => syllabify(n.replace(/[^a-zA-Z]/g, "")).length).filter((n) => n > 0);
    if (sylls.length) {
      const lo = Math.min(...sylls);
      const hi = Math.max(...sylls);
      culture.syllableRange = [
        Math.min(culture.syllableRange[0], Math.max(2, lo)),
        Math.max(culture.syllableRange[1], Math.min(5, hi))
      ];
    }
  }
  culture.summary = oneBreath(culture);
  refreshSamples(culture);
  return { accepted, rejected, segmented, added };
}
var MOOD_ADJ = {
  harsh: "clipped and forceful",
  soft: "smooth and flowing",
  bright: "sharp and keen",
  grand: "weighty and old",
  exotic: "foreign but readable"
};
function topConsonants(culture, n = 3) {
  var _a;
  const counts = /* @__PURE__ */ new Map();
  const all = [...culture.elements.start, ...culture.elements.middle, ...culture.elements.end].join("").toLowerCase();
  for (const ch of all) if (!VOWELS.has(ch) && ch !== "-" && ch !== "y") counts.set(ch, ((_a = counts.get(ch)) != null ? _a : 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map((e) => e[0]);
}
function topEndings(culture, n = 2) {
  var _a;
  const counts = /* @__PURE__ */ new Map();
  for (const e of culture.elements.end) {
    const k = e.toLowerCase();
    counts.set(k, ((_a = counts.get(k)) != null ? _a : 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map((e) => e[0]);
}
function oneBreath(culture) {
  const [lo, hi] = culture.syllableRange;
  const avg = (lo + hi) / 2;
  const lengthAdj = avg <= 2.5 ? "short" : avg <= 3.5 ? "measured" : "long and ceremonial";
  const cons = topConsonants(culture);
  const consStr = cons.length >= 2 ? `${cons.slice(0, -1).join(", ")} and ${cons[cons.length - 1]}` : cons.join("");
  const endsStr = topEndings(culture).join(" or ");
  return `${culture.name} names are ${lengthAdj}, ${MOOD_ADJ[culture.mood]}, favour ${consStr}, and usually end in ${endsStr}.`;
}
function makeCultureCard(culture, shuffle = 0) {
  const rng = rngFrom(`${culture.seed}::card::${shuffle}`);
  const samples = [
    ...generateBatch(culture, "personal", 2, void 0, rng),
    ...generateBatch(culture, "house", 1, void 0, rng),
    ...generateBatch(culture, "place", 1, void 0, rng)
  ];
  const glossaryPreview = culture.roots.filter((r) => r.weight >= 2).slice(0, 6).concat(culture.roots.slice(0, 6)).slice(0, 6).map((r) => ({ form: r.form, meaning: r.meaning, weight: weightLabel(r.weight) }));
  return { summary: culture.summary || oneBreath(culture), samples, packs: culture.appliedPacks, glossaryPreview };
}
var DRIFT_PRESETS = {
  dialect: 0.35,
  sister: 0.65,
  distant: 1
};
var wavesOf = (amount) => typeof amount === "number" ? Math.max(0, amount) : DRIFT_PRESETS[amount];
var levelOf = (amount) => typeof amount !== "number" ? amount : amount <= 0.5 ? "dialect" : amount < 1 ? "sister" : "distant";
var MIN_WAVE_SHARE = 0.15;
var IRREGULAR_RATE = 0.03;
var SOUND_CLASSES = {
  V: ["a", "e", "i", "o", "u"],
  T: ["p", "t", "k", "c"],
  D: ["b", "d", "g", "g"],
  F: ["f", "th", "h", "h"],
  Z: ["v", "dh", "gh", "gh"],
  N: ["m", "n"],
  R: ["l", "r"]
};
var toSounds = (s) => {
  var _a;
  return (_a = s.match(/[tdgkpscw]h|qu|C\+|[^]/g)) != null ? _a : [];
};
var isVowelSound = (s) => s !== void 0 && VOWELS.has(s);
var isConsonantSound = (s) => s !== void 0 && !VOWELS.has(s) && s !== "y";
function soundMatches(token, sound) {
  var _a, _b;
  if (sound === void 0) return false;
  if (token === "C" || token === "C+") return isConsonantSound(sound);
  return (_b = (_a = SOUND_CLASSES[token]) == null ? void 0 : _a.includes(sound)) != null ? _b : token === sound;
}
function contextMatches(pattern, sounds, at, dir) {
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
function rewriteSounds(rule, fromTokens, matched) {
  const classes = fromTokens.map((t, k) => ({ t, s: matched[k] })).filter((x) => x.t === "C" || x.t in SOUND_CLASSES);
  let nth = 0;
  return toSounds(rule.to).map((tok) => {
    if (/[1-9]/.test(tok)) return matched[Number(tok) - 1];
    if (tok !== "C" && !(tok in SOUND_CLASSES)) return tok;
    const src = classes[nth++];
    return tok === src.t ? src.s : SOUND_CLASSES[tok][SOUND_CLASSES[src.t].indexOf(src.s)];
  });
}
var WHOLE_WORD = { initial: true, final: true };
var SLOT_EDGES = {
  start: { initial: true, final: false },
  middle: { initial: false, final: false },
  end: { initial: false, final: true }
};
function unstressedSounds(sounds, edges, stress) {
  let group = -1, inVowel = false;
  const groups = sounds.map((s, i) => {
    const v = isVowelSound(s) || s === "y" && i > 0;
    if (v && !inVowel) group++;
    inVowel = v;
    return Math.max(0, group);
  });
  if (stress === "initial") return groups.map((g) => !edges.initial || g > 0);
  const last = Math.max(0, group);
  if (!edges.final) return groups.map(() => false);
  return groups.map((g) => (last > 0 || !edges.initial) && g !== last - 1);
}
function applyOneRule(word, rule, edges, stress) {
  const sounds = toSounds(word), from = toSounds(rule.from), out = [];
  const weak = rule.when === "unstressed" ? unstressedSounds(sounds, edges, stress) : [];
  const eligible = (i) => {
    const next = i + from.length, left = out[out.length - 1], right = sounds[next];
    if (rule.before && !contextMatches(rule.before, sounds, next, 1)) return false;
    if (rule.after && !contextMatches(rule.after, out, out.length - 1, -1)) return false;
    switch (rule.when) {
      case "always":
        return true;
      case "intervocalic":
        return isVowelSound(left) && isVowelSound(right);
      case "initial":
        return edges.initial && i === 0;
      case "final":
        return edges.final && next === sounds.length;
      case "after_vowel":
        return isVowelSound(left);
      case "before_vowel":
        return isVowelSound(right);
      case "after_consonant":
        return isConsonantSound(left);
      case "before_consonant":
        return isConsonantSound(right);
      case "unstressed":
        return weak[i];
    }
  };
  for (let i = 0; i < sounds.length; ) {
    if (from.every((t, k) => soundMatches(t, sounds[i + k])) && eligible(i)) {
      out.push(...rewriteSounds(rule, from, sounds.slice(i, i + from.length)));
      i += from.length;
    } else out.push(sounds[i++]);
  }
  return out.join("");
}
function repairWord(word, edges) {
  let w = word.replace(/([bcdfghjklmnpqrstvwxz])\1{2,}/g, "$1$1").replace(/([cdgkpst])hh+/g, "$1h").replace(/hh+/g, "h").replace(/fh/g, "f").replace(/[aeiou]{3,}/g, (m) => m.slice(0, 2)).replace(/((?:[tdgkpscw]h|[^aeiouy]){2})((?:[tdgkpscw]h|[^aeiouy]){2,})/g, "$1e$2");
  if (edges.final) {
    w = w.replace(/([^aeiouylr])([lr])$/, "$1e$2").replace(/([^aeiouylrmn])([mn])$/, "$1e$2").replace(/([^aeiouylrmnv])(v|dh|gh)$/, "$1e$2").replace(/lr$/, "ler");
  }
  return w;
}
function evolveForm(form, changes, edges, stress) {
  const dash = form.startsWith("-");
  const core = form.replace(/^-/, "");
  const hasVowel = (w2) => /[aeiouy]/.test(w2);
  let w = core.toLowerCase();
  for (const rule of changes) {
    const next = applyOneRule(w, rule, edges, stress);
    if (next === w) continue;
    if (next.length === 0 || hasVowel(w) && !hasVowel(next)) continue;
    const repaired = repairWord(next, edges);
    if (edges.initial && edges.final && repaired.length < Math.min(3, w.length)) continue;
    w = repaired;
  }
  if (/^[A-Z]/.test(core)) w = cap(w);
  return dash ? "-" + w : w;
}
function evolveWord(form, changes, stress = "initial") {
  return evolveForm(form, changes, form.startsWith("-") ? SLOT_EDGES.end : WHOLE_WORD, stress);
}
function evolveElements(elements, changes, stress) {
  const run = (slot) => elements[slot].map((el) => evolveForm(el, changes, SLOT_EDGES[slot], stress));
  return { start: run("start"), middle: run("middle"), end: run("end") };
}
var shareChanged = (before, after) => before.length ? after.filter((w, i) => w !== before[i]).length / before.length : 0;
function resolveSoundChanges(source, packIds, waves) {
  var _a;
  const { stress } = source;
  let words = source.roots.map((r) => r.form);
  const changes = [];
  const progress = { ...source.driftProgress };
  for (const id of packIds) {
    const pack = DRIFT_PACKS[id];
    if (!pack) continue;
    const all = pack.waves.flatMap((w) => w.rules);
    const waveEnds = pack.waves.map((_, k) => pack.waves.slice(0, k + 1).reduce((n, w) => n + w.rules.length, 0));
    for (let left = waves; left > 1e-9; left -= 1) {
      const start = (_a = progress[id]) != null ? _a : 0;
      const offered = [];
      const changedBy = [];
      let w = words;
      for (let k = 0; k < all.length; k++) {
        const at = (start + k) % all.length;
        if (k > 0 && (at === 0 || waveEnds.includes(at)) && shareChanged(words, w) >= MIN_WAVE_SHARE) break;
        const rule = all[at];
        offered.push({ ...rule });
        w = w.map((x) => evolveWord(x, [rule], stress));
        changedBy.push(shareChanged(words, w));
      }
      const target = left * changedBy[changedBy.length - 1];
      const cut = left >= 1 ? offered.length : target > 0 ? changedBy.findIndex((c) => c >= target) + 1 : Math.ceil(left * offered.length);
      const chosen = offered.slice(0, cut);
      words = words.map((x) => evolveWord(x, chosen, stress));
      changes.push(...chosen);
      progress[id] = start + cut;
    }
  }
  return { changes, progress };
}
function forecastDrift(culture, packIds, amount) {
  var _a, _b;
  const ids = typeof packIds === "string" ? [packIds] : packIds;
  const { changes } = resolveSoundChanges(culture, ids, wavesOf(amount));
  const forms = culture.roots.map((r) => r.form);
  const waves = DRIFT_PACKS[ids[0]].waves;
  let at = ((_b = (_a = culture.driftProgress) == null ? void 0 : _a[ids[0]]) != null ? _b : 0) % waves.reduce((n, w) => n + w.rules.length, 0);
  const wave = waves.find((w) => (at -= w.rules.length) < 0);
  return {
    packId: ids[0],
    share: shareChanged(forms, forms.map((f) => evolveWord(f, changes, culture.stress))),
    stage: wave.stage,
    stageDescription: wave.plainDescription
  };
}
function suggestDriftPack(culture, amount = "sister") {
  const miss = (id) => Math.abs(forecastDrift(culture, id, amount).share - 0.5);
  return Object.keys(DRIFT_PACKS).filter((id) => DRIFT_PACKS[id].appliesTo === "descent").map((id) => ({ id, d: miss(id) })).sort((a, b) => a.d - b.d)[0].id;
}
var WEAR_STEP = 0.5;
function wearDown(culture, before, priorWear) {
  const mean = (roots) => roots.reduce((n, r) => n + syllabify(r.form).length, 0) / Math.max(1, roots.length);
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
function evolveRoots(roots, changes, stress, recipe, spellingMode) {
  return roots.map((r) => {
    const root = { ...r };
    delete root.irregular;
    if (spellingMode === "etymological" && r.origin.includes("+")) return root;
    const regular = evolveWord(r.form, changes, stress);
    if (regular === r.form) return root;
    if (rngFrom(`${recipe}::irregular::${r.meaning}::${r.form}`)() < IRREGULAR_RATE) root.irregular = { expected: regular };
    else root.form = regular;
    return root;
  });
}
function recipeKey(parents, packIds, amount) {
  return `${parents.map((p) => p.id).join("+")}::${packIds.join("+")}::${amount}`;
}
function evolveClasses(classes, changes, stress) {
  return classes.map((c) => ({
    ...c,
    ...c.endings ? { endings: [...new Set(c.endings.map((e) => evolveForm(e, changes, SLOT_EDGES.end, stress)))] } : {},
    ...c.rootPolicy ? { rootPolicy: {
      ...c.rootPolicy,
      include: [...c.rootPolicy.include],
      ...c.rootPolicy.exclude ? { exclude: [...c.rootPolicy.exclude] } : {}
    } } : {}
  }));
}
function traceWord(root, culture, allCultures) {
  var _a, _b;
  const steps = [];
  const seen = /* @__PURE__ */ new Set();
  let word = root, at = culture;
  while (word && at && !seen.has(at.id)) {
    seen.add(at.id);
    const step = { cultureId: at.id, cultureName: at.name, form: word.form };
    if (word.irregular) step.irregular = word.irregular;
    const etyma = (_a = word.etyma) != null ? _a : [];
    if (etyma.length > 1) step.blendedWith = etyma.slice(1);
    steps.unshift(step);
    const up = etyma[0];
    if (!up) break;
    const meaning = word.meaning;
    at = allCultures.find((c) => c.id === up.cultureId);
    word = at == null ? void 0 : at.roots.find((r) => r.meaning === meaning && r.form === up.form);
    if (!word) steps.unshift({ cultureId: up.cultureId, cultureName: (_b = at == null ? void 0 : at.name) != null ? _b : "a lost ancestor", form: up.form });
  }
  return steps;
}
function deriveCulture(parent, name, drift, driftPackIds, overrides = {}, spellingMode = "phonetic") {
  var _a, _b, _c, _d, _e, _f, _g;
  const seed = (_a = overrides.id) != null ? _a : `${name}::from::${shortHash(parent.id)}::${Date.now().toString(36)}`;
  const { changes: soundChanges, progress } = resolveSoundChanges(parent, driftPackIds, wavesOf(drift));
  const elements = evolveElements(parent.elements, soundChanges, parent.stress);
  const roots = evolveRoots(parent.roots, soundChanges, parent.stress, recipeKey([parent], driftPackIds, drift), spellingMode).map((r, i) => ({ ...r, etyma: [{ cultureId: parent.id, form: parent.roots[i].form }] }));
  const culture = {
    id: seed,
    name,
    seed,
    mood: parent.mood,
    register: parent.register,
    familiarity: parent.familiarity,
    environment: (_b = overrides.environment) != null ? _b : parent.environment,
    elements,
    middleChance: parent.middleChance,
    syllableRange: [...parent.syllableRange],
    stress: parent.stress,
    roots,
    appliedPacks: [...parent.appliedPacks],
    registry: [],
    summary: "",
    defaultGeneration: (_c = parent.defaultGeneration) != null ? _c : "mixed",
    parentIds: [parent.id],
    generation: ((_d = parent.generation) != null ? _d : 0) + 1,
    driftLevel: levelOf(drift),
    ...typeof drift === "number" ? { driftWaves: drift } : {},
    driftPackIds,
    soundChanges,
    driftProgress: progress,
    driftMode: "family",
    relation: "branch"
  };
  wearDown(culture, parent.roots, (_e = parent.wear) != null ? _e : 0);
  if (parent.traditionId) culture.traditionId = parent.traditionId;
  if ((_f = overrides.packs) == null ? void 0 : _f.length) {
    applySemanticPacks(culture, [.../* @__PURE__ */ new Set([...culture.appliedPacks, ...overrides.packs])]);
  }
  if ((_g = parent.classes) == null ? void 0 : _g.length) {
    culture.classes = evolveClasses(parent.classes, soundChanges, parent.stress);
    culture.gendered = parent.gendered;
  } else seedGenderClasses(culture);
  refreshSamples(culture);
  culture.summary = oneBreath(culture);
  return culture;
}
function spellOutRule(rule, inventory) {
  var _a;
  const tokens = toSounds(rule.from);
  let combos = [[]];
  for (const t of tokens) {
    const options = t === "C" || t === "C+" ? inventory.filter(isConsonantSound) : (_a = SOUND_CLASSES[t]) != null ? _a : [t];
    combos = combos.flatMap((c) => [...new Set(options)].map((o) => [...c, o]));
  }
  return combos.map((from) => ({ from, to: rewriteSounds(rule, tokens, from) }));
}
function awkwardness(form) {
  const sounds = toSounds(form);
  let n = legalOnset(form) ? 0 : 1, consonants = 0, vowels = 0;
  sounds.forEach((s, i) => {
    var _a;
    consonants = isConsonantSound(s) ? consonants + 1 : 0;
    vowels = isVowelSound(s) ? vowels + 1 : 0;
    if (consonants > 2 || vowels > 2) n++;
    if (s === sounds[i - 1] && (isVowelSound(s) || !isVowelSound(sounds[i - 2]) || !isVowelSound(sounds[i + 1]))) n++;
    if (s.length === 2 && ((_a = sounds[i - 1]) == null ? void 0 : _a.length) === 2) n++;
  });
  if (consonants >= 2 && !/^[lrmns]$/.test(sounds[sounds.length - 2])) n++;
  return n;
}
function undoRule(word, { rule, pairs }, edges, stress, rate, rng) {
  const limit = awkwardness(word);
  const gives = (form) => evolveForm(form, [rule], edges, stress) === word;
  let now = toSounds(word);
  let fits = gives(word);
  for (let i = 0; i <= now.length; i++) {
    if (fits && rng() >= rate) continue;
    const sources = pairs.filter((p) => p.to.every((s, k) => now[i + k] === s));
    let next;
    while (!next && sources.length) {
      const [p] = sources.splice(Math.floor(rng() * sources.length), 1);
      const older = [...now.slice(0, i), ...p.from, ...now.slice(i + p.to.length)], form = older.join("");
      if (toSounds(form).length === older.length && awkwardness(form) <= limit && gives(form) && repairWord(form, edges) === form) next = older;
    }
    if (!next) continue;
    const grew = next.length > now.length;
    now = next;
    fits = true;
    if (grew) break;
  }
  return fits ? now.join("") : null;
}
var MAX_CONTRADICTED = 0.05;
function undoChanges(roots, stress, rules, rate, recipe) {
  const forms = roots.map((r) => r.form.toLowerCase());
  const inventory = [...new Set(forms.flatMap(toSounds))];
  const chosen = [];
  const contradicted = /* @__PURE__ */ new Set();
  let words = forms;
  for (let k = rules.length - 1; k >= 0; k--) {
    const law = { rule: rules[k], pairs: spellOutRule(rules[k], inventory), key: `${recipe}::undo::${k}` };
    const before = words;
    const undone = before.map((w, i) => undoRule(w, law, WHOLE_WORD, stress, rate, rngFrom(`${law.key}::${roots[i].meaning}::${w}`)));
    const newly = undone.flatMap((w, i) => w === null && !contradicted.has(i) ? [i] : []);
    if ((contradicted.size + newly.length) / Math.max(1, forms.length) > MAX_CONTRADICTED) continue;
    if (undone.every((w, i) => w === null || w === before[i])) continue;
    newly.forEach((i) => contradicted.add(i));
    words = undone.map((w, i) => w != null ? w : before[i]);
    chosen.unshift(law);
  }
  return {
    changes: chosen.map((c) => ({ ...c.rule })),
    words: roots.map((root, i) => ({ root, form: words[i] })),
    share: shareChanged(forms, words),
    misfits: words.filter((w, i) => evolveForm(w, chosen.map((c) => c.rule), WHOLE_WORD, stress) !== forms[i]).length,
    reach: rules.length,
    undo: (form, slot) => {
      var _a;
      const dash = form.startsWith("-") ? "-" : "", core = form.slice(dash.length);
      let w = core.toLowerCase();
      for (const law of [...chosen].reverse()) w = (_a = undoRule(w, law, SLOT_EDGES[slot], stress, rate, rngFrom(`${law.key}::${slot}::${w}`))) != null ? _a : w;
      return dash + (/^[A-Z]/.test(core) ? cap(w) : w);
    }
  };
}
function reconstruct(culture, packId, drift) {
  const waves = wavesOf(drift), pack = DRIFT_PACKS[packId].waves;
  const rules = pack.flatMap((w, k) => w.rules.slice(0, Math.ceil(Math.min(1, Math.max(0, waves - k)) * w.rules.length)));
  const own = culture.roots.filter((r) => !r.loanOrigin);
  const target = Math.min(0.85, 1 - 0.5 ** waves);
  return [0.15, 0.3, 0.45, 0.6].map((rate) => undoChanges(own, culture.stress, rules, rate, `${culture.id}::before::${packId}::${drift}`)).sort((a, b) => Math.abs(a.share - target) - Math.abs(b.share - target))[0];
}
function suggestAncestorPack(culture, drift) {
  const target = Math.min(0.85, 1 - 0.5 ** wavesOf(drift));
  return Object.keys(DRIFT_PACKS).filter((id) => DRIFT_PACKS[id].appliesTo === "descent").map((id) => ({ id, miss: Math.abs(reconstruct(culture, id, drift).share - target) })).sort((x, y) => x.miss - y.miss)[0].id;
}
function deriveAncestor(child, name, drift, packId, relation = "branch", id) {
  var _a, _b, _c;
  if ((_a = child.parentIds) == null ? void 0 : _a.length) throw new Error("deriveAncestor: this language already has a parent");
  const past = reconstruct(child, packId, drift);
  const seed = id != null ? id : `${name}::before::${shortHash(child.id)}::${Date.now().toString(36)}`;
  const undoAll = (slot) => [...new Set(child.elements[slot].map((e) => past.undo(e, slot)))];
  const ancestor = {
    id: seed,
    name,
    seed,
    mood: child.mood,
    register: child.register,
    familiarity: child.familiarity,
    environment: child.environment,
    elements: { start: undoAll("start"), middle: undoAll("middle"), end: undoAll("end") },
    middleChance: child.middleChance,
    syllableRange: [...child.syllableRange],
    stress: child.stress,
    roots: past.words.map(({ root, form }) => {
      const older2 = { ...root, form: /^[A-Z]/.test(root.form) ? cap(form) : form };
      delete older2.irregular;
      delete older2.etyma;
      return older2;
    }),
    appliedPacks: [...child.appliedPacks],
    registry: [],
    summary: "",
    defaultGeneration: (_b = child.defaultGeneration) != null ? _b : "mixed",
    generation: 0,
    status: "dead",
    reconstructedFrom: child.id,
    ...child.traditionId ? { traditionId: child.traditionId } : {},
    ...child.gendered !== void 0 ? { gendered: child.gendered } : {}
  };
  if ((_c = child.classes) == null ? void 0 : _c.length) {
    ancestor.classes = evolveClasses(child.classes, [], child.stress).map((c) => c.endings ? { ...c, endings: [...new Set(c.endings.map((e) => past.undo(e, "end")))] } : c);
  } else seedGenderClasses(ancestor);
  const mean = (roots) => roots.reduce((n, r) => n + syllabify(r.form).length, 0) / Math.max(1, roots.length);
  const wear = mean(ancestor.roots) - mean(past.words.map((w) => w.root));
  for (let i = Math.floor(Math.max(0, wear) / WEAR_STEP); i > 0; i--) {
    ancestor.syllableRange = [ancestor.syllableRange[0], ancestor.syllableRange[1] + 1];
    ancestor.register = ancestor.register === "modern" ? "balanced" : "ancient";
  }
  const older = new Map(past.words.map((w, i) => [w.root, ancestor.roots[i].form]));
  const updated = {
    ...child,
    roots: child.roots.map((r) => {
      const from = older.get(r);
      if (from === void 0) return r;
      const expected = evolveWord(from, past.changes, child.stress);
      return { ...r, etyma: [{ cultureId: seed, form: from }], ...expected === r.form ? {} : { irregular: { expected } } };
    }),
    parentIds: [seed],
    generation: 1,
    relation,
    driftMode: "family",
    driftLevel: levelOf(drift),
    driftPackIds: [packId],
    soundChanges: past.changes,
    driftProgress: { [packId]: past.reach },
    wear,
    ...typeof drift === "number" ? { driftWaves: drift } : {}
  };
  refreshSamples(ancestor);
  ancestor.summary = oneBreath(ancestor);
  return { ancestor, child: updated };
}
function mergeCultures(parents, name, drift, driftPackIds, overrides = {}, spellingMode = "phonetic") {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  if (parents.length < 2) throw new Error("mergeCultures requires at least two parents");
  const seed = (_a = overrides.id) != null ? _a : `${name}::merge::${shortHash(parents.map((p) => p.id).join("+"))}::${Date.now().toString(36)}`;
  const recipe = recipeKey(parents, driftPackIds, drift);
  const rng = rngFrom(recipe + "::merge");
  const mergeSlot = (slot, targetSize) => {
    const per = Math.max(1, Math.round(targetSize / parents.length));
    const pooled = parents.flatMap((p) => sample(rng, p.elements[slot], per));
    const seen = /* @__PURE__ */ new Set();
    const out = pooled.filter((el) => {
      const k = el.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    if (out.length < targetSize) {
      const rest = parents.flatMap((p) => p.elements[slot]).filter((el) => !seen.has(el.toLowerCase()));
      out.push(...sample(rng, rest, targetSize - out.length));
    }
    return out.slice(0, targetSize);
  };
  const elements = {
    start: mergeSlot("start", 10),
    middle: mergeSlot("middle", 8),
    end: mergeSlot("end", 5)
  };
  const byMeaning = /* @__PURE__ */ new Map();
  for (const p of parents) {
    for (const r of p.roots) {
      if (!byMeaning.has(r.meaning)) byMeaning.set(r.meaning, []);
      byMeaning.get(r.meaning).push({ ...r, etyma: [{ cultureId: p.id, form: r.form }] });
    }
  }
  const roots = [];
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
    blended = blended.replace(/[aeiou]{3,}/g, (m) => m.slice(0, 2));
    if (blended.length < 3) blended = a.form;
    roots.push({
      form: blended[0].toUpperCase() + blended.slice(1).toLowerCase(),
      meaning,
      origin: `${a.origin}+${b.origin}`,
      weight: Math.min(3, Math.max(a.weight, b.weight)),
      tags: [.../* @__PURE__ */ new Set([...(_b = a.tags) != null ? _b : [], ...(_c = b.tags) != null ? _c : []])],
      // ?? guards roots saved before tags existed
      etyma: [...a.etyma, ...b.etyma]
    });
  }
  const modeOf = (values) => {
    const counts = /* @__PURE__ */ new Map();
    for (const v of values) {
      const k = String(v);
      const e = counts.get(k);
      if (e) e.n++;
      else counts.set(k, { v, n: 1 });
    }
    const max = Math.max(...[...counts.values()].map((e) => e.n));
    const tied = [...counts.values()].filter((e) => e.n === max).map((e) => e.v);
    return pick(rng, tied);
  };
  const syllLo = Math.min(...parents.map((p) => p.syllableRange[0]));
  const syllHi = Math.max(...parents.map((p) => p.syllableRange[1]));
  const culture = {
    id: seed,
    name,
    seed,
    mood: modeOf(parents.map((p) => p.mood)),
    register: modeOf(parents.map((p) => p.register)),
    familiarity: modeOf(parents.map((p) => p.familiarity)),
    environment: (_d = overrides.environment) != null ? _d : parents[0].environment,
    elements,
    middleChance: parents.reduce((t, p) => t + p.middleChance, 0) / parents.length,
    syllableRange: [syllLo, Math.max(syllLo, syllHi)],
    stress: modeOf(parents.map((p) => p.stress)),
    roots,
    appliedPacks: [...new Set(parents.flatMap((p) => p.appliedPacks))],
    registry: [],
    summary: "",
    defaultGeneration: (_f = (_e = parents.find((p) => p.defaultGeneration)) == null ? void 0 : _e.defaultGeneration) != null ? _f : "mixed",
    parentIds: parents.map((p) => p.id),
    generation: Math.max(...parents.map((p) => {
      var _a2;
      return (_a2 = p.generation) != null ? _a2 : 0;
    })) + 1,
    driftLevel: levelOf(drift),
    ...typeof drift === "number" ? { driftWaves: drift } : {},
    driftPackIds,
    driftMode: "family-contact",
    relation: "merge"
  };
  const inheritedTradition = (_g = parents.find((p) => p.traditionId)) == null ? void 0 : _g.traditionId;
  if (inheritedTradition) culture.traditionId = inheritedTradition;
  const reached = {};
  for (const p of parents) for (const [id, n] of Object.entries((_h = p.driftProgress) != null ? _h : {})) reached[id] = Math.max((_i = reached[id]) != null ? _i : 0, n);
  const { changes: soundChanges, progress } = resolveSoundChanges({ ...culture, driftProgress: reached }, driftPackIds, wavesOf(drift) * 0.5);
  const beforeSettling = culture.roots;
  culture.soundChanges = soundChanges;
  culture.driftProgress = progress;
  culture.elements = evolveElements(culture.elements, soundChanges, culture.stress);
  culture.roots = evolveRoots(culture.roots, soundChanges, culture.stress, recipe, spellingMode);
  wearDown(culture, beforeSettling, parents.reduce((n, p) => {
    var _a2;
    return n + ((_a2 = p.wear) != null ? _a2 : 0);
  }, 0) / parents.length);
  if ((_j = overrides.packs) == null ? void 0 : _j.length) {
    applySemanticPacks(culture, [.../* @__PURE__ */ new Set([...culture.appliedPacks, ...overrides.packs])]);
  }
  seedGenderClasses(culture);
  refreshSamples(culture);
  culture.summary = oneBreath(culture);
  return culture;
}
function ageCulture(culture, packId, drift, category = "personal", spellingMode = "phonetic") {
  if (!DRIFT_PACKS[packId]) throw new Error(`ageCulture: unknown drift pack '${packId}'`);
  const { changes: soundChanges } = resolveSoundChanges(culture, [packId], wavesOf(drift));
  const modernElements = evolveElements(culture.elements, soundChanges, culture.stress);
  const modernRoots = evolveRoots(culture.roots, soundChanges, culture.stress, recipeKey([culture], [packId], drift), spellingMode);
  const modernView = { ...culture, elements: modernElements, roots: modernRoots };
  const archaicRng = rngFrom(`${culture.seed}::age::samples::archaic::${packId}::${drift}`);
  const modernSampleRng = rngFrom(`${culture.seed}::age::samples::modern::${packId}::${drift}`);
  return {
    archaic: {
      elements: culture.elements,
      roots: culture.roots,
      samples: generateBatch(culture, category, 3, "sound", archaicRng)
    },
    modern: {
      elements: modernElements,
      roots: modernRoots,
      samples: generateBatch(modernView, category, 3, "sound", modernSampleRng)
    },
    packId,
    drift
  };
}
function resolvePlaceSourceCulture(culture, allCultures, placeType) {
  var _a;
  let current = culture;
  let hops = PLACE_TYPE_DRIFT_DEPTH[placeType];
  while (hops > 0) {
    const parents = ((_a = current.parentIds) != null ? _a : []).map((id) => allCultures.find((c) => c.id === id)).filter((c) => !!c);
    if (parents.length === 0) break;
    current = parents.reduce((best, p) => {
      var _a2, _b;
      const bg = (_a2 = best.generation) != null ? _a2 : 0, pg = (_b = p.generation) != null ? _b : 0;
      if (pg !== bg) return pg < bg ? p : best;
      const bi = best.driftLevel ? DRIFT_PRESETS[best.driftLevel] : 0;
      const pi = p.driftLevel ? DRIFT_PRESETS[p.driftLevel] : 0;
      return pi < bi ? p : best;
    });
    hops--;
  }
  return current;
}
var CONTACT_DOMAIN_TAGS = {
  administration: ["rank"],
  religion: ["sacred"],
  warfare: ["war", "weapon"],
  trade: ["trade", "wealth", "craft"],
  "place-features": ["place", "mountain", "river", "water", "sea", "forest", "earth", "settlement"]
};
function legalOnset(word) {
  const w = word.replace(/^-/, "").toLowerCase();
  const m = w.match(/^[^aeiou]*/);
  const onset = m ? m[0] : "";
  return onset === "" || LEGAL_ONSETS.has(onset);
}
function previewContactEdge(donor, borrower, edge, category = "personal") {
  var _a;
  const rng = rngFrom(`${edge.id}::contact::${donor.id}::${borrower.id}`);
  const domainTags = edge.domains.flatMap((d) => CONTACT_DOMAIN_TAGS[d]);
  const matching = domainTags.length ? donor.roots.filter((r) => {
    var _a2;
    return ((_a2 = r.tags) != null ? _a2 : []).some((t) => domainTags.includes(t));
  }) : [];
  const pool = matching.length >= 3 ? matching : donor.roots;
  const count = Math.max(1, Math.round(edge.strength * pool.length));
  const chosen = sample(rng, pool, Math.min(count, pool.length));
  const reshaping = DRIFT_PACKS.prestige_exonym.waves.flatMap((w) => w.rules);
  const existingForms = borrower.roots.map((r) => r.form.toLowerCase());
  const loanedRoots = [];
  for (const donorRoot of chosen) {
    const reshaped = evolveWord(donorRoot.form, reshaping, borrower.stress);
    if (!legalOnset(reshaped)) continue;
    if (existingForms.some((f) => levenshtein(reshaped.toLowerCase(), f) < 2)) continue;
    existingForms.push(reshaped.toLowerCase());
    loanedRoots.push({
      form: reshaped[0].toUpperCase() + reshaped.slice(1).toLowerCase(),
      meaning: donorRoot.meaning,
      origin: `loan:${donor.id}`,
      weight: 1,
      tags: (_a = donorRoot.tags) != null ? _a : [],
      loanOrigin: { donorCultureId: donor.id, edgeId: edge.id }
    });
  }
  const previewCulture = { ...borrower, roots: [...borrower.roots, ...loanedRoots] };
  const sampleRng = rngFrom(`${edge.id}::contact::samples`);
  const samples = generateBatch(previewCulture, category, 3, "sound", sampleRng);
  return { loanedRoots, samples };
}
function acceptLoanedRoots(borrower, loanedRoots) {
  const existingForms = new Set(borrower.roots.map((r) => r.form.toLowerCase()));
  for (const r of loanedRoots) {
    if (!existingForms.has(r.form.toLowerCase())) {
      borrower.roots.push(r);
      existingForms.add(r.form.toLowerCase());
    }
  }
  refreshSamples(borrower);
}
function ageAt(world, year) {
  var _a, _b;
  return (_b = (_a = world.ages.filter((a) => a.from <= year).sort((a, b) => b.from - a.from)[0]) == null ? void 0 : _a.label) != null ? _b : "";
}
function periodText(culture, world) {
  var _a;
  const status = (_a = culture.status) != null ? _a : "living";
  const fate = status === "dead" ? "no longer spoken" : status === "liturgical" ? "now only liturgical" : "";
  if (!culture.period) return fate;
  const { from, to } = culture.period;
  let text = to === void 0 ? `from ${from}` : `${from} to ${to}`;
  if (world) {
    const a = ageAt(world, from), b = ageAt(world, to != null ? to : world.now);
    if (a || b) text += ` (${a && b && a !== b ? `${a} to ${b}` : a || b})`;
  }
  return fate ? `${text}, ${fate}` : text;
}
function mintLanguageName(source, taken, rng) {
  const used = new Set([...taken].map((n) => n.toLowerCase()));
  const free = generateBatch(source, "personal", 12, void 0, void 0, rng).map((g) => g.name).filter((n) => !used.has(n.toLowerCase()));
  if (free.length) return rng ? free.sort((a, b) => a.length - b.length)[0] : free[0];
  const base = placeholderName(source);
  let name = base;
  for (let i = 2; used.has(name.toLowerCase()); i++) name = `${base}${i}`;
  return name;
}
var MANAGED_START = "<!-- lf:managed:start -->";
var MANAGED_END = "<!-- lf:managed:end -->";
function placeholderName(culture) {
  const rng = rngFrom(`${culture.seed}::placeholder`);
  const start = pick(rng, culture.elements.start);
  const endRaw = pick(rng, culture.elements.end).replace(/^-/, "");
  let form = (start + endRaw).toLowerCase().replace(/[aeiou]{3,}/g, (m) => m.slice(0, 2));
  if (form.length < 3) form = start.toLowerCase() + "a" + endRaw.toLowerCase();
  return form[0].toUpperCase() + form.slice(1);
}
function refreshSamples(culture) {
  const salt = `${culture.roots.length}:${culture.elements.start.join(",")}:${culture.elements.end.join(",")}`;
  const card = makeCultureCard(culture, salt.length);
  culture.sampleNames = card.samples.map((s) => ({
    name: s.name,
    pronunciation: s.pronunciation,
    category: s.category,
    gloss: s.gloss,
    className: s.className
  }));
}
function renameCulture(culture, newName, translatedName) {
  culture.name = newName.trim();
  if (translatedName !== void 0) {
    const t = translatedName.trim();
    culture.translatedName = t || void 0;
  }
  culture.summary = oneBreath(culture);
}
function renderFrontmatter(culture, kind = "language") {
  const lines = [
    "---",
    `lf-id: ${JSON.stringify(culture.id)}`,
    `lf-kind: ${kind}`,
    `languageforge-culture: ${culture.name}`,
    ...culture.translatedName ? [`translated-name: ${JSON.stringify(culture.translatedName)}`] : [],
    `seed: ${JSON.stringify(culture.seed)}`,
    `mood: ${culture.mood}`,
    `register: ${culture.register}`,
    `packs: [${culture.appliedPacks.join(", ")}]`,
    "---"
  ];
  return lines.join("\n");
}
function glossaryNoteTitle(culture) {
  return `${culture.name} Glossary`;
}
function renderManagedInner(culture, allCultures, world) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const lines = [];
  lines.push(`# ${culture.name}`);
  lines.push("");
  if ((_a = culture.translatedName) == null ? void 0 : _a.trim()) {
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
  if ((_b = culture.fromNames) == null ? void 0 : _b.length) {
    lines.push(`Seeded from your own names: ${culture.fromNames.join(", ")}.`);
    lines.push("");
  }
  const tradition = culture.traditionId ? NAMING_TRADITIONS[culture.traditionId] : void 0;
  if (tradition) {
    lines.push(`Naming tradition: ${tradition.label}.`);
    lines.push("");
  }
  const parents = ((_c = culture.parentIds) != null ? _c : []).map((id) => allCultures.find((c) => c.id === id)).filter((c) => !!c);
  const descendants = allCultures.filter((c) => {
    var _a2;
    return (_a2 = c.parentIds) == null ? void 0 : _a2.includes(culture.id);
  });
  if (parents.length > 0 || descendants.length > 0) {
    lines.push("## Family");
    lines.push("");
    const packLabel = ((_d = culture.driftPackIds) == null ? void 0 : _d.length) ? ` via ${culture.driftPackIds.join(" + ")}` : "";
    const wiki = (c) => `[[${c.name}]]`;
    if (parents.length === 1) {
      if (parents[0].reconstructedFrom === culture.id) lines.push(`Its ancestor was reconstructed from ${culture.name}'s own words.`, "");
      lines.push(`${culture.relation === "stage" ? "Grew out of" : "Descended from"}: ${wiki(parents[0])} (generation ${(_e = culture.generation) != null ? _e : 1}, drift: ${(_f = culture.driftLevel) != null ? _f : "unknown"}${packLabel})`);
    } else if (parents.length >= 2) {
      lines.push(`Merged from: ${parents.map(wiki).join(" + ")} (generation ${(_g = culture.generation) != null ? _g : 1}, contact drift: ${(_h = culture.driftLevel) != null ? _h : "unknown"}${packLabel})`);
    }
    if ((_i = culture.driftPackIds) == null ? void 0 : _i.length) {
      const flavor = culture.driftPackIds.map((id) => {
        var _a2;
        return (_a2 = DRIFT_PACKS[id]) == null ? void 0 : _a2.plainDescription;
      }).filter((s) => !!s).join(" ");
      if (flavor) lines.push(`*${flavor}*`);
    }
    if ((_j = culture.soundChanges) == null ? void 0 : _j.length) {
      lines.push("");
      lines.push(`Sound changes, in order: ${culture.soundChanges.map(describeSoundChange).join("; ")}.`);
    }
    if (descendants.length > 0) {
      const later = descendants.filter((c) => c.relation === "stage"), daughters = descendants.filter((c) => c.relation !== "stage");
      if (later.length) lines.push(`Became: ${later.map(wiki).join(", ")}`);
      if (daughters.length) lines.push(`Descendants: ${daughters.map(wiki).join(", ")}`);
    }
    lines.push("");
  }
  lines.push("## Sample names");
  lines.push("");
  const samples = ((_k = culture.sampleNames) == null ? void 0 : _k.length) ? culture.sampleNames : makeCultureCard(culture).samples.map((s) => ({
    name: s.name,
    pronunciation: s.pronunciation,
    category: s.category,
    gloss: s.gloss,
    className: s.className
  }));
  for (const s of samples) {
    let line = `- **${s.name}** (${s.category}) \u2014 say it: *${s.pronunciation}*`;
    if (s.gloss) {
      line += ` \u2014 "${s.gloss}"`;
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
  lines.push("Paste romanised names (Latin letters) via **Import names\u2026** to bend this language's sounds. Raw non-Latin script is skipped.");
  lines.push("");
  if ((_l = culture.importedNames) == null ? void 0 : _l.length) {
    lines.push("Imported into this language:");
    lines.push("");
    for (const n of culture.importedNames) lines.push(`- ${n}`);
    lines.push("");
  } else if ((_m = culture.fromNames) == null ? void 0 : _m.length) {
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
    lines.push("_Gender marking off \u2014 feminine/masculine hidden; custom classes still apply._");
    lines.push("");
  }
  lines.push("| Class | Endings | Roots | Meaning | Sample |");
  lines.push("|---|---|---|---|---|");
  for (const cls of visibleClasses(culture)) {
    const ends = resolveClassEndings(culture, cls).join(", ") || "\u2014";
    let roots = "\u2014";
    if (cls.rootPolicy) {
      const bits = [...cls.rootPolicy.include];
      if ((_n = cls.rootPolicy.exclude) == null ? void 0 : _n.length) bits.push(`\u2212${cls.rootPolicy.exclude.join(",\u2212")}`);
      roots = `${cls.rootPolicy.mode}: ${bits.join(", ")}`;
    }
    const meaning = (_o = cls.generation) != null ? _o : "inherit";
    const classSamples = classSpecimens(culture, cls.id, 2).join(", ") || "\u2014";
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
function hasHeading(text, heading) {
  return new RegExp(`(^|\\n)## ${heading}(\\s|$)`).test(text);
}
function extractDescriptionFromPage(body) {
  if (!body) return "";
  const after = body.split(/^## Description[^\S\n]*$/m)[1];
  return after ? after.split(/^## |^<!-- lf:managed:start -->/m)[0].trim() : "";
}
var WHEN_TEXT = {
  always: "everywhere",
  intervocalic: "between vowels",
  initial: "at the start of a word",
  final: "at the end of a word",
  after_vowel: "after a vowel",
  before_vowel: "before a vowel",
  after_consonant: "after a consonant",
  before_consonant: "before a consonant",
  unstressed: "in unstressed syllables"
};
function describeSoundChange(c) {
  if (c.before || c.after || /[A-Z1-9]/.test(c.from + c.to)) return c.gloss;
  return `${c.to ? `${c.from} > ${c.to}` : `${c.from} is lost`} ${WHEN_TEXT[c.when]}`;
}
function historyCell(root, culture, allCultures) {
  const steps = traceWord(root, culture, allCultures);
  if (steps.length < 2) return "";
  const path = steps.map((s, i) => {
    let text = (i === 0 ? "\\*" : "") + s.form.toLowerCase();
    if (s.blendedWith) text += ` (blended with ${s.blendedWith.map((e) => e.form.toLowerCase()).join(", ")})`;
    if (s.irregular) text += ` (irregular; expected ${s.irregular.expected.toLowerCase()})`;
    return text;
  });
  return path.join(" > ");
}
function renderGlossaryManagedInner(culture, allCultures) {
  const lines = [];
  lines.push(`# ${glossaryNoteTitle(culture)}`);
  lines.push("");
  lines.push(`Part of [[${culture.name}]].`);
  lines.push("");
  const inherited = culture.roots.some((r) => {
    var _a;
    return (_a = r.etyma) == null ? void 0 : _a.length;
  });
  lines.push(inherited ? "| Form | Meaning | Frequency | History |" : "| Form | Meaning | Frequency |");
  lines.push(inherited ? "|---|---|---|---|" : "|---|---|---|");
  for (const r of culture.roots.slice().sort((a, b) => b.weight - a.weight)) {
    const row = `| ${r.form} | ${r.meaning} | ${weightLabel(r.weight)} |`;
    lines.push(inherited ? `${row} ${historyCell(r, culture, allCultures)} |` : row);
  }
  lines.push("");
  return lines.join("\n");
}
function renderGlossaryPage(culture, allCultures = [], existingBody) {
  const fm = renderFrontmatter(culture, "glossary");
  const managed = `${MANAGED_START}
${renderGlossaryManagedInner(culture, allCultures)}${MANAGED_END}`;
  if (!existingBody) return `${fm}

${managed}
`;
  let body = existingBody;
  const fmMatch = body.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  if (fmMatch) body = body.slice(fmMatch[0].length);
  const startIdx = body.indexOf(MANAGED_START);
  const endIdx = body.indexOf(MANAGED_END);
  if (startIdx >= 0 && endIdx > startIdx) {
    const before = body.slice(0, startIdx);
    const after = body.slice(endIdx + MANAGED_END.length);
    return `${fm}

${(before + managed + after).replace(/^\s+/, "")}`;
  }
  const user = body.trim();
  return user ? `${fm}

${managed}

${user}
` : `${fm}

${managed}
`;
}
function renderLanguagePage(culture, allCultures = [], existingBody, world) {
  const fm = renderFrontmatter(culture, "language");
  const managed = `${MANAGED_START}
${renderManagedInner(culture, allCultures, world)}${MANAGED_END}`;
  const descStub = "## Description\n\n";
  const notesStub = "## Notes\n";
  if (!existingBody) {
    return `${fm}

${descStub}${managed}

${notesStub}`;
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
    if (!hasHeading(spliced, "Notes")) spliced = spliced.replace(/\s*$/, "") + `

${notesStub}`;
    return `${fm}

${spliced.replace(/^\s+/, "")}`;
  }
  const user = body.trim();
  let migrated = `${fm}

${descStub}${managed}

`;
  if (user) migrated += `${user}

`;
  if (!hasHeading(migrated, "Notes")) migrated += notesStub;
  return migrated;
}

// src/history.ts
var YEARS_PER_WAVE = 500;
var RATE_FACTOR = { conservative: 0.5, normal: 1, fast: 2 };
var MAX_WAVES = 6;
function defaultWorld(now = 1e3) {
  return {
    now,
    ages: [
      { label: "Ancient", from: now - 3e3 },
      { label: "Old", from: now - 1500 },
      { label: "Middle", from: now - 800 },
      { label: "Modern", from: now - 300 }
    ]
  };
}
var formatAges = (ages) => ages.map((a) => `${a.label}: ${a.from}`).join(", ");
function parseAges(text) {
  const out = [];
  for (const part of text.split(/[,\n]/).map((s) => s.trim()).filter(Boolean)) {
    const m = part.match(/^(.+?)\s*:\s*(-?\d+)$/);
    if (!m) return null;
    out.push({ label: m[1].trim(), from: Number(m[2]) });
  }
  return out.sort((a, b) => a.from - b.from);
}
function parseYear(text) {
  return /^\s*-?\d+\s*$/.test(text) ? Number(text) : null;
}
function wavesForSpan(years, rate = "normal") {
  return Math.min(MAX_WAVES, Math.max(0, years) / YEARS_PER_WAVE * RATE_FACTOR[rate]);
}
function checkDates(dates, world, parents = [], children = []) {
  var _a;
  const { from, to } = dates;
  if (from > world.now) return `It cannot begin after the current year, ${world.now}.`;
  if (to !== void 0 && to <= from) return "It has to end after it begins.";
  if (to !== void 0 && to > world.now) return `It cannot end after the current year, ${world.now}.`;
  if (((_a = dates.status) != null ? _a : "living") === "living" && to !== void 0) return "A living language has no end year.";
  for (const p of parents) {
    if (!p.period) continue;
    if (from <= p.period.from) return `It has to begin after ${p.name} does, in ${p.period.from}.`;
    if (p.period.to !== void 0 && from > p.period.to) return `${p.name} was no longer spoken after ${p.period.to}.`;
  }
  for (const c of children) {
    if (!c.period) continue;
    if (c.period.from <= from) return `${c.name} came from it in ${c.period.from}, so it has to begin earlier.`;
    if (to !== void 0 && c.period.from > to) return `${c.name} came from it in ${c.period.from}, so it cannot end before then.`;
  }
  return null;
}
function checkStage(parent, from, children) {
  const already = children.find((c) => c.relation === "stage");
  if (already) return `${parent.name} has already become ${already.name}. Make this a branch, or add the stage to ${already.name}.`;
  const later = from === void 0 ? void 0 : children.find((c) => c.period && c.period.from > from);
  return later ? `${later.name} branched off ${parent.name} in ${later.period.from}, so ${parent.name} cannot end in ${from}.` : null;
}
function checkWorld(world, cultures) {
  const late = cultures.find((c) => {
    var _a;
    return c.period && Math.max(c.period.from, (_a = c.period.to) != null ? _a : c.period.from) > world.now;
  });
  return late ? `${late.name} has dates after ${world.now}. Change those first.` : null;
}
function suggestStageName(parent, world, taken, from) {
  var _a;
  const labels = [...world.ages.map((a) => a.label), "Old", "Middle", "Modern", "Late"];
  const prefix = labels.find((l) => parent.name.startsWith(`${l} `));
  const base = parent.name.slice(prefix ? prefix.length + 1 : 0).replace(/^Proto-/, "");
  const used = new Set(taken.map((n) => n.toLowerCase()));
  const age = from === void 0 ? "" : ageAt(world, from);
  const options = [age, "Late"].filter((l) => l && l !== prefix).map((l) => `${l} ${base}`);
  return (_a = options.find((n) => !used.has(n.toLowerCase()))) != null ? _a : mintLanguageName(parent, taken);
}
function withDescendants(cultures, id) {
  const byId = new Map(cultures.map((c) => [c.id, c]));
  const ids = /* @__PURE__ */ new Set([id]);
  const owned = (c) => {
    var _a;
    return (_a = c.parentIds) == null ? void 0 : _a.some((p) => {
      var _a2;
      return ids.has(p) && ((_a2 = byId.get(p)) == null ? void 0 : _a2.reconstructedFrom) !== c.id;
    });
  };
  for (let size = 0; size !== ids.size; ) {
    size = ids.size;
    for (const c of cultures) if (owned(c)) ids.add(c.id);
  }
  return cultures.filter((c) => ids.has(c.id));
}
function recountBelow(cultures, top) {
  const kids = cultures.filter((c) => {
    var _a;
    return (_a = c.parentIds) == null ? void 0 : _a.includes(top.id);
  });
  for (const kid of kids) {
    const parents = cultures.filter((c) => kid.parentIds.includes(c.id));
    kid.generation = Math.max(...parents.map((p) => {
      var _a;
      return (_a = p.generation) != null ? _a : 0;
    })) + 1;
    recountBelow(cultures, kid);
  }
}
function removeLanguage(cultures, id) {
  const gone = withDescendants(cultures, id);
  const kept = cultures.filter((c) => !gone.includes(c));
  for (const c of kept) {
    if (gone.some((g) => {
      var _a;
      return g.relation === "stage" && ((_a = g.parentIds) == null ? void 0 : _a[0]) === c.id;
    })) {
      delete c.status;
      if (c.period) c.period = { from: c.period.from };
    }
    if (gone.some((g) => {
      var _a;
      return g.reconstructedFrom === c.id && ((_a = c.parentIds) == null ? void 0 : _a.includes(g.id));
    })) {
      for (const key of ["parentIds", "relation", "driftMode", "driftLevel", "driftPackIds", "driftWaves", "driftProgress", "soundChanges", "wear"]) delete c[key];
      c.roots = c.roots.map((r) => {
        const own = { ...r };
        delete own.etyma;
        delete own.irregular;
        return own;
      });
      delete c.generation;
      recountBelow(kept, c);
    }
  }
  return kept;
}
function driftBefore(child, d) {
  var _a;
  return child.period && d.from !== void 0 ? wavesForSpan(child.period.from - d.from, d.rate) : (_a = d.drift) != null ? _a : "sister";
}
function checkAncestor(child, from) {
  var _a;
  if ((_a = child.parentIds) == null ? void 0 : _a.length) return `${child.name} already has an ancestor.`;
  if (child.period && (from === void 0 || from >= child.period.from)) return `The ancestor has to begin before ${child.name} does, in ${child.period.from}.`;
  return null;
}
function addAncestor(cultures, child, d) {
  const made = deriveAncestor(child, d.name, driftBefore(child, d), d.packId, d.relation);
  if (child.period && d.from !== void 0) made.ancestor.period = { from: d.from, to: child.period.from };
  const next = cultures.map((c) => c.id === child.id ? made.child : c);
  next.push(made.ancestor);
  recountBelow(next, made.child);
  return { ancestor: made.ancestor, cultures: next };
}
function suggestAncestorName(child, relation, world, taken, from) {
  var _a;
  const labels = [...world.ages.map((a) => a.label), "Old", "Middle", "Modern", "Late", "Early"];
  const prefix = labels.find((l) => child.name.startsWith(`${l} `));
  const base = child.name.slice(prefix ? prefix.length + 1 : 0).replace(/^Proto-/, "");
  const used = new Set(taken.map((n) => n.toLowerCase()));
  const age = from === void 0 ? "" : ageAt(world, from);
  const options = relation === "branch" ? [`Proto-${base}`, `Pre-${base}`] : [age, "Old", "Early"].filter((l) => l && l !== prefix).map((l) => `${l} ${base}`);
  return (_a = options.find((n) => !used.has(n.toLowerCase()))) != null ? _a : mintLanguageName(child, taken);
}
function driftFor(parent, d) {
  var _a;
  return parent.period && d.from !== void 0 ? wavesForSpan(d.from - parent.period.from, d.rate) : (_a = d.drift) != null ? _a : "sister";
}
function deriveInTime(parent, d) {
  const child = deriveCulture(parent, d.name, driftFor(parent, d), d.packIds, d.overrides, d.spelling);
  child.relation = d.relation;
  if (parent.period && d.from !== void 0) child.period = { from: d.from };
  return child;
}
function closeForStage(parent, stage) {
  var _a;
  if (stage.relation !== "stage") return;
  if (((_a = parent.status) != null ? _a : "living") === "living") parent.status = "dead";
  if (parent.period && stage.period) parent.period = { from: parent.period.from, to: stage.period.from };
}
function datedProto(proto, start) {
  var _a, _b;
  return { ...proto, period: { ...proto.period, from: (_b = (_a = proto.period) == null ? void 0 : _a.from) != null ? _b : start } };
}
function buildNode(parent, node, plan, protoId) {
  const c = deriveInTime(parent, {
    name: node.name.trim(),
    relation: node.relation,
    from: node.from,
    rate: node.rate,
    packIds: node.packIds,
    // Stable ids: rebuilding an edited plan leaves every untouched language exactly as it was.
    overrides: { id: `history::${shortHash(protoId + plan.seed)}::${node.key}` }
  });
  c.status = node.status;
  return c;
}
function proposeHistory(proto, req, world) {
  var _a, _b, _c;
  const rng = rngFrom(`${proto.id}::history::${req.seed}`);
  const plan = { seed: req.seed, start: (_b = (_a = proto.period) == null ? void 0 : _a.from) != null ? _b : req.start, nodes: [] };
  const depth = world.now - plan.start;
  const between = (lo, hi) => lo + rng() * (hi - lo);
  const grid = depth >= 1e3 ? 10 : 1;
  const year = (y, after) => Math.min(world.now - 1, Math.max(after + 1, Math.round(y / grid) * grid));
  const taken = [...(_c = req.taken) != null ? _c : [], proto.name];
  let nextKey = 1;
  const choosePack = (parent, from, siblings, inherited) => {
    const waves = wavesForSpan(from - parent.period.from, req.rate);
    const options = Object.keys(DRIFT_PACKS).filter((id) => DRIFT_PACKS[id].appliesTo === "descent" && !siblings.includes(id)).map((id) => ({ id, share: forecastDrift(parent, id, waves).share })).sort((a, b) => b.share - a.share);
    const lively = options.filter((o) => o.share >= 0.15);
    if (inherited && rng() < 0.5 && lively.some((o) => o.id === inherited)) return inherited;
    const pool = lively.length ? lively : options.slice(0, 1);
    return pool[Math.floor(rng() * pool.length)].id;
  };
  const add = (parent, parentKey, node) => {
    const full = { ...node, key: `n${nextKey++}`, parentKey, rate: req.rate };
    plan.nodes.push(full);
    taken.push(full.name);
    return { key: full.key, culture: buildNode(parent, full, plan, proto.id) };
  };
  const growLine = (parent, parentKey, first, pack, dies, asStage) => {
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
      const status = !last ? "dead" : !dies ? "living" : rng() < 0.3 ? "liturgical" : "dead";
      const made = add(at, key, {
        name,
        relation: i > 0 || asStage ? "stage" : "branch",
        from,
        status,
        packIds: [usedPack],
        ...last && dies ? { to: end } : {}
      });
      at = made.culture;
      key = made.key;
      before = from;
    });
  };
  const split = (parent, parentKey, lines2) => {
    const from0 = parent.period.from;
    const room = world.now - from0;
    const splitAt = year(from0 + Math.min(1500, room * between(0.2, 0.35)), from0);
    if (lines2.length === 1) {
      growLine(parent, parentKey, splitAt, choosePack(parent, splitAt, []), lines2[0], true);
      return;
    }
    const groups = Array.from({ length: lines2.length >= 5 && rng() < 0.5 ? 3 : 2 }, () => []);
    lines2.forEach((dies, i) => groups[i < groups.length ? i : Math.floor(rng() * groups.length)].push(dies));
    const siblings = [];
    groups.forEach((group, i) => {
      const from = year(splitAt + i * Math.min(120, room * 0.04), from0);
      const pack = choosePack(parent, from, siblings);
      siblings.push(pack);
      if (group.length === 1) {
        growLine(parent, parentKey, from, pack, group[0], false);
        return;
      }
      const base = mintLanguageName(parent, taken, rng);
      taken.push(base);
      const made = add(parent, parentKey, {
        name: `Proto-${base}`,
        relation: "branch",
        from,
        status: "dead",
        packIds: [pack]
      });
      split(made.culture, made.key, group);
    });
  };
  const lines = [...new Array(req.living).fill(false), ...new Array(req.extinct).fill(true)];
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [lines[i], lines[j]] = [lines[j], lines[i]];
  }
  split(datedProto(proto, plan.start), null, lines);
  return plan;
}
function removeFromPlan(plan, key) {
  const gone = /* @__PURE__ */ new Set([key]);
  for (const n of plan.nodes) if (n.parentKey && gone.has(n.parentKey)) gone.add(n.key);
  return { ...plan, nodes: plan.nodes.filter((n) => !gone.has(n.key)) };
}
function endOf(plan, key) {
  const kids = plan.nodes.filter((n) => n.parentKey === key);
  const stage = kids.find((n) => n.relation === "stage");
  if (stage) return stage.from;
  const node = plan.nodes.find((n) => n.key === key);
  if ((node == null ? void 0 : node.to) !== void 0) return node.to;
  return kids.length && (node == null ? void 0 : node.status) !== "living" ? Math.max(...kids.map((n) => n.from)) : void 0;
}
function checkPlan(proto, plan, world, taken = []) {
  var _a, _b, _c, _d, _e, _f;
  const out = [];
  if (!plan.nodes.length) out.push({ key: null, problem: "There are no languages in this history." });
  const names = /* @__PURE__ */ new Map();
  for (const n of [...taken, proto.name, ...plan.nodes.map((x) => x.name)].map((s) => s.trim().toLowerCase())) names.set(n, ((_a = names.get(n)) != null ? _a : 0) + 1);
  for (const n of plan.nodes) {
    const say = (problem) => out.push({ key: n.key, problem: `${n.name.trim() || "Unnamed"}: ${problem}` });
    const parent = plan.nodes.find((p) => p.key === n.parentKey);
    const parentName = (_b = parent == null ? void 0 : parent.name) != null ? _b : proto.name, parentFrom = (_c = parent == null ? void 0 : parent.from) != null ? _c : plan.start;
    const parentEnd = (_e = endOf(plan, n.parentKey)) != null ? _e : parent ? void 0 : (_d = proto.period) == null ? void 0 : _d.to;
    const end = endOf(plan, n.key);
    const kids = plan.nodes.filter((k) => k.parentKey === n.key);
    if (!n.name.trim()) say("needs a name.");
    else if (((_f = names.get(n.name.trim().toLowerCase())) != null ? _f : 0) > 1) say("another language already has this name.");
    if (n.from <= parentFrom) say(`has to begin after ${parentName} does, in ${parentFrom}.`);
    if (n.from > world.now) say(`cannot begin after the current year, ${world.now}.`);
    if (parentEnd !== void 0 && n.from > parentEnd) say(`begins after ${parentName} ended, in ${parentEnd}.`);
    if (kids.filter((k) => k.relation === "stage").length > 1) say("has two next stages; make one of them a branch.");
    if (n.status === "living" && kids.some((k) => k.relation === "stage")) say("has a later stage, so it cannot still be living.");
    if (n.status !== "living" && end === void 0) say("needs an end year, because it is no longer spoken.");
    if (end !== void 0 && end <= n.from) say("has to end after it begins.");
    if (end !== void 0 && end > world.now) say(`cannot end after the current year, ${world.now}.`);
  }
  return out;
}
function buildHistory(proto, plan) {
  var _a, _b, _c;
  const root = datedProto(proto, plan.start);
  const made = /* @__PURE__ */ new Map();
  for (const n of plan.nodes) {
    const parent = n.parentKey === null ? root : made.get(n.parentKey);
    if (!parent) throw new Error(`buildHistory: ${n.name} comes before its parent in the plan`);
    made.set(n.key, buildNode(parent, n, plan, proto.id));
  }
  for (const n of plan.nodes) {
    const c = made.get(n.key);
    const to = n.status === "living" ? void 0 : endOf(plan, n.key);
    c.period = to === void 0 ? { from: n.from } : { from: n.from, to };
  }
  const end = (_a = endOf(plan, null)) != null ? _a : Math.max(...plan.nodes.filter((n) => n.parentKey === null).map((n) => n.from));
  root.period = { from: root.period.from, to: Math.max(end, (_b = root.period.to) != null ? _b : end) };
  if (((_c = root.status) != null ? _c : "living") === "living") root.status = "dead";
  return { proto: root, cultures: [...made.values()] };
}

// src/familyTreeView.ts
var NODE_W = 112;
var NODE_H = 36;
var H_GAP = 28;
var V_GAP = 72;
var PAD = 12;
var UNION_R = 10;
var FOREST_GAP = 48;
function generationOf(c, byId, memo, stack) {
  var _a;
  if (memo.has(c.id)) return memo.get(c.id);
  if (stack.has(c.id)) return 0;
  if (c.generation !== void 0) {
    memo.set(c.id, c.generation);
    return c.generation;
  }
  const parents = ((_a = c.parentIds) != null ? _a : []).map((id) => byId.get(id)).filter((p) => !!p);
  if (parents.length === 0) {
    memo.set(c.id, 0);
    return 0;
  }
  stack.add(c.id);
  const g = Math.max(...parents.map((p) => generationOf(p, byId, memo, stack))) + 1;
  stack.delete(c.id);
  memo.set(c.id, g);
  return g;
}
function unionKey(parentIds) {
  return [...parentIds].sort().join("+");
}
function connectedComponents(cultures) {
  var _a, _b;
  const byId = new Map(cultures.map((c) => [c.id, c]));
  const adj = /* @__PURE__ */ new Map();
  for (const c of cultures) adj.set(c.id, /* @__PURE__ */ new Set());
  for (const c of cultures) {
    for (const pid of (_a = c.parentIds) != null ? _a : []) {
      if (!byId.has(pid)) continue;
      adj.get(c.id).add(pid);
      adj.get(pid).add(c.id);
    }
  }
  const seen = /* @__PURE__ */ new Set();
  const comps = [];
  for (const c of cultures) {
    if (seen.has(c.id)) continue;
    const ids = [];
    const stack = [c.id];
    seen.add(c.id);
    while (stack.length) {
      const id = stack.pop();
      ids.push(id);
      for (const n of (_b = adj.get(id)) != null ? _b : []) {
        if (seen.has(n)) continue;
        seen.add(n);
        stack.push(n);
      }
    }
    comps.push(ids.map((id) => byId.get(id)));
  }
  return comps;
}
function forestComplexity(members) {
  var _a, _b;
  if (members.length <= 1) return 0;
  const ids = new Set(members.map((c) => c.id));
  let edges = 0;
  let merges = 0;
  let maxGen = 0;
  for (const c of members) {
    const pids = ((_a = c.parentIds) != null ? _a : []).filter((id) => ids.has(id));
    edges += pids.length;
    if (pids.length >= 2) merges++;
    maxGen = Math.max(maxGen, (_b = c.generation) != null ? _b : 0);
  }
  return members.length * 100 + maxGen * 20 + merges * 15 + edges;
}
function offsetLayout(layout, dx) {
  return {
    width: layout.width + dx,
    height: layout.height,
    nodes: layout.nodes.map((n) => ({ ...n, cx: n.cx + dx })),
    unions: layout.unions.map((u) => ({ ...u, cx: u.cx + dx })),
    edges: layout.edges.map((e) => ({
      x1: e.x1 + dx,
      y1: e.y1,
      x2: e.x2 + dx,
      y2: e.y2,
      childIds: e.childIds
    }))
  };
}
function layoutConnectedForest(cultures) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const byId = new Map(cultures.map((c) => [c.id, c]));
  const genMemo = /* @__PURE__ */ new Map();
  const gen = /* @__PURE__ */ new Map();
  for (const c of cultures) {
    gen.set(c.id, generationOf(c, byId, genMemo, /* @__PURE__ */ new Set()));
  }
  const unionsByKey = /* @__PURE__ */ new Map();
  for (const c of cultures) {
    const pids = ((_a = c.parentIds) != null ? _a : []).filter((id) => byId.has(id));
    if (pids.length < 2) continue;
    const key = unionKey(pids);
    let u = unionsByKey.get(key);
    if (!u) {
      u = { parentIds: [...pids].sort(), childIds: [] };
      unionsByKey.set(key, u);
    }
    u.childIds.push(c.id);
  }
  const soloChildren = /* @__PURE__ */ new Map();
  for (const c of cultures) {
    const pids = ((_b = c.parentIds) != null ? _b : []).filter((id) => byId.has(id));
    if (pids.length !== 1) continue;
    const list = (_c = soloChildren.get(pids[0])) != null ? _c : [];
    list.push(c.id);
    soloChildren.set(pids[0], list);
  }
  const byGen = /* @__PURE__ */ new Map();
  for (const c of cultures) {
    const g = gen.get(c.id);
    const list = (_d = byGen.get(g)) != null ? _d : [];
    list.push(c.id);
    byGen.set(g, list);
  }
  const maxGen = cultures.length === 0 ? 0 : Math.max(0, ...[...byGen.keys()]);
  const xIndex = /* @__PURE__ */ new Map();
  for (let g = 0; g <= maxGen; g++) {
    const ids = (_e = byGen.get(g)) != null ? _e : [];
    ids.sort((a, b) => {
      const ca = byId.get(a);
      const cb = byId.get(b);
      if (g > 0) {
        const avg = (id) => {
          var _a2, _b2;
          const pids = (_b2 = (_a2 = byId.get(id)) == null ? void 0 : _a2.parentIds) != null ? _b2 : [];
          const slots = pids.map((p) => xIndex.get(p)).filter((n) => n !== void 0);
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
  const nodePos = /* @__PURE__ */ new Map();
  const pitch = NODE_W + H_GAP;
  for (let g = 0; g <= maxGen; g++) {
    const ids = (_f = byGen.get(g)) != null ? _f : [];
    const startX = PAD + NODE_W / 2;
    ids.forEach((id, i) => {
      nodePos.set(id, {
        cx: startX + i * pitch,
        cy: PAD + NODE_H / 2 + g * (NODE_H + V_GAP)
      });
    });
  }
  for (let iter = 0; iter < 4; iter++) {
    for (let g = 1; g <= maxGen; g++) {
      const ids = (_g = byGen.get(g)) != null ? _g : [];
      const targets = ids.map((id) => {
        var _a2, _b2;
        const pids = (_b2 = (_a2 = byId.get(id)) == null ? void 0 : _a2.parentIds) != null ? _b2 : [];
        const pxs = pids.map((p) => {
          var _a3;
          return (_a3 = nodePos.get(p)) == null ? void 0 : _a3.cx;
        }).filter((n) => n !== void 0);
        const cx = pxs.length ? pxs.reduce((s, n) => s + n, 0) / pxs.length : nodePos.get(id).cx;
        return { id, cx };
      });
      targets.sort((a, b) => a.cx - b.cx || a.id.localeCompare(b.id));
      let cursor = PAD + NODE_W / 2;
      for (const t of targets) {
        const cx = Math.max(cursor, t.cx);
        const pos = nodePos.get(t.id);
        pos.cx = cx;
        cursor = cx + pitch;
      }
    }
    for (let g = 0; g < maxGen; g++) {
      for (const id of (_h = byGen.get(g)) != null ? _h : []) {
        const kids = [...(_i = soloChildren.get(id)) != null ? _i : []];
        for (const u of unionsByKey.values()) {
          if (u.parentIds.includes(id)) kids.push(...u.childIds);
        }
        const kxs = kids.map((k) => {
          var _a2;
          return (_a2 = nodePos.get(k)) == null ? void 0 : _a2.cx;
        }).filter((n) => n !== void 0);
        if (kxs.length === 0) continue;
        const mean = kxs.reduce((s, n) => s + n, 0) / kxs.length;
        const pos = nodePos.get(id);
        pos.cx = pos.cx * 0.6 + mean * 0.4;
      }
      const ids = [...(_j = byGen.get(g)) != null ? _j : []];
      ids.sort((a, b) => nodePos.get(a).cx - nodePos.get(b).cx || a.localeCompare(b));
      let cursor = PAD + NODE_W / 2;
      for (const id of ids) {
        const pos = nodePos.get(id);
        pos.cx = Math.max(cursor, pos.cx);
        cursor = pos.cx + pitch;
      }
    }
  }
  const placedUnions = [];
  for (const [key, u] of unionsByKey) {
    const pxs = u.parentIds.map((id) => {
      var _a2;
      return (_a2 = nodePos.get(id)) == null ? void 0 : _a2.cx;
    }).filter((n) => n !== void 0);
    const pys = u.parentIds.map((id) => {
      var _a2;
      return (_a2 = nodePos.get(id)) == null ? void 0 : _a2.cy;
    }).filter((n) => n !== void 0);
    const cys = u.childIds.map((id) => {
      var _a2;
      return (_a2 = nodePos.get(id)) == null ? void 0 : _a2.cy;
    }).filter((n) => n !== void 0);
    if (pxs.length < 2 || cys.length === 0) continue;
    const cx = (Math.min(...pxs) + Math.max(...pxs)) / 2;
    const parentBottom = Math.max(...pys) + NODE_H / 2;
    const childTop = Math.min(...cys) - NODE_H / 2;
    const cy = (parentBottom + childTop) / 2;
    placedUnions.push({ key, parentIds: u.parentIds, childIds: u.childIds, cx, cy });
  }
  const edges = [];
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
    const parents = u.parentIds.map((id) => nodePos.get(id)).filter((p) => !!p);
    if (parents.length < 2) continue;
    const minPx = Math.min(...parents.map((p) => p.cx));
    const maxPx = Math.max(...parents.map((p) => p.cx));
    const barY = u.cy;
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
  const nodes = cultures.map((c) => {
    const p = nodePos.get(c.id);
    return { id: c.id, name: c.name, cx: p.cx, cy: p.cy };
  });
  let minLeft = Infinity;
  for (const n of nodes) minLeft = Math.min(minLeft, n.cx - NODE_W / 2);
  for (const u of placedUnions) minLeft = Math.min(minLeft, u.cx - UNION_R);
  for (const e of edges) minLeft = Math.min(minLeft, e.x1, e.x2);
  const pull = Number.isFinite(minLeft) ? minLeft - PAD : 0;
  if (pull > 0) {
    for (const n of nodes) n.cx -= pull;
    for (const u of placedUnions) u.cx -= pull;
    for (const e of edges) {
      e.x1 -= pull;
      e.x2 -= pull;
    }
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
    edges
  };
}
function layoutFamilyTree(cultures) {
  if (cultures.length === 0) {
    return { width: PAD * 2, height: PAD * 2, nodes: [], unions: [], edges: [] };
  }
  const comps = connectedComponents(cultures);
  const trees = comps.filter((c) => c.length > 1);
  const singles = comps.filter((c) => c.length === 1);
  trees.sort((a, b) => {
    var _a, _b, _c, _d;
    const d = forestComplexity(b) - forestComplexity(a);
    if (d !== 0) return d;
    const na = (_b = (_a = a.slice().sort((x, y) => x.name.localeCompare(y.name))[0]) == null ? void 0 : _a.name) != null ? _b : "";
    const nb = (_d = (_c = b.slice().sort((x, y) => x.name.localeCompare(y.name))[0]) == null ? void 0 : _c.name) != null ? _d : "";
    return na.localeCompare(nb);
  });
  singles.sort((a, b) => a[0].name.localeCompare(b[0].name));
  const ordered = [...trees, ...singles];
  let cursorX = 0;
  let height = PAD * 2;
  const merged = { width: 0, height: 0, nodes: [], unions: [], edges: [] };
  for (let i = 0; i < ordered.length; i++) {
    const local = layoutConnectedForest(ordered[i]);
    const localLeft = Math.min(
      ...local.nodes.map((n) => n.cx - NODE_W / 2),
      ...local.unions.length ? local.unions.map((u) => u.cx - UNION_R) : [Infinity],
      PAD
    );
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
    edges: merged.edges
  };
}
var AXIS_W = 96;
var TIMELINE_H = 620;
var LINEAGE_GAP = NODE_H + 40;
function drawnYears(cultures, world) {
  var _a;
  const byId = new Map(cultures.map((c) => [c.id, c]));
  const kids = (id) => cultures.filter((c) => {
    var _a2;
    return (_a2 = c.parentIds) == null ? void 0 : _a2.includes(id);
  });
  const years = new Map(cultures.filter((c) => c.period).map((c) => [c.id, c.period.from]));
  for (let settled = false; !settled; ) {
    settled = true;
    for (const c of cultures) {
      if (years.has(c.id)) continue;
      const above = ((_a = c.parentIds) != null ? _a : []).filter((id) => byId.has(id)).map((id) => years.get(id)).filter((y) => y !== void 0);
      const below = kids(c.id).map((k) => years.get(k.id)).filter((y) => y !== void 0);
      if (!above.length && !below.length) continue;
      years.set(c.id, below.length ? Math.min(...below) - 1 : Math.min(world.now, Math.max(...above) + 1));
      settled = false;
    }
  }
  return years;
}
function layoutTimeline(cultures, world) {
  var _a, _b, _c;
  const families = connectedComponents(cultures);
  const dated = families.filter((f) => f.some((c) => c.period)).sort((a, b) => forestComplexity(b) - forestComplexity(a));
  const undated = families.filter((f) => !f.some((c) => c.period)).flat();
  const shown = dated.flat();
  const byId = new Map(shown.map((c) => [c.id, c]));
  const years = drawnYears(shown, world);
  const parentsOf = (c) => {
    var _a2;
    return ((_a2 = c.parentIds) != null ? _a2 : []).filter((id) => byId.has(id));
  };
  const endOf2 = (c) => {
    var _a2, _b2, _c2;
    return (_c2 = (_a2 = c.period) == null ? void 0 : _a2.to) != null ? _c2 : c.period && ((_b2 = c.status) != null ? _b2 : "living") === "living" ? world.now : years.get(c.id);
  };
  const first = Math.min(...years.values());
  const marks = [.../* @__PURE__ */ new Set([...years.values(), ...shown.map(endOf2), ...world.ages.map((a) => a.from).filter((y) => y > first && y < world.now), world.now])].sort((a, b) => a - b);
  const perYear = TIMELINE_H / Math.max(1, marks[marks.length - 1] - first);
  const yAt = /* @__PURE__ */ new Map();
  marks.forEach((year, i) => {
    let y = i === 0 ? PAD + NODE_H / 2 : yAt.get(marks[i - 1]) + (year - marks[i - 1]) * perYear;
    for (const c of shown) {
      if (years.get(c.id) !== year) continue;
      for (const p of parentsOf(c)) if (years.get(p) < year) y = Math.max(y, yAt.get(years.get(p)) + LINEAGE_GAP);
    }
    yAt.set(year, y);
  });
  const homeKids = /* @__PURE__ */ new Map();
  for (const c of shown) {
    const home = parentsOf(c)[0];
    if (home) homeKids.set(home, [...(_a = homeKids.get(home)) != null ? _a : [], c]);
  }
  const cx = /* @__PURE__ */ new Map();
  let next = AXIS_W + PAD + NODE_W / 2;
  const place = (c) => {
    var _a2;
    const kids = ((_a2 = homeKids.get(c.id)) != null ? _a2 : []).sort((a, b) => years.get(a.id) - years.get(b.id) || a.name.localeCompare(b.name));
    const outlives = kids.length > 0 && endOf2(c) > Math.max(...kids.map((k) => years.get(k.id)));
    if (!kids.length || outlives) {
      cx.set(c.id, next);
      next += NODE_W + H_GAP;
    }
    kids.forEach(place);
    if (kids.length && !outlives) cx.set(c.id, (cx.get(kids[0].id) + cx.get(kids[kids.length - 1].id)) / 2);
  };
  for (const family of dated) {
    family.filter((c) => parentsOf(c).length === 0).sort((a, b) => a.name.localeCompare(b.name)).forEach(place);
    next += FOREST_GAP - H_GAP;
  }
  const pos = (id) => ({ x: cx.get(id), y: yAt.get(years.get(id)) });
  const edges = [];
  const unions = [];
  for (const c of shown) {
    const parents = parentsOf(c);
    if (!parents.length) continue;
    const at = pos(c.id);
    const siblings = parents.length > 1 ? [c] : ((_b = homeKids.get(parents[0])) != null ? _b : []).filter((k) => parentsOf(k).length === 1);
    const bar = Math.min(...siblings.map((k) => pos(k.id).y)) - NODE_H / 2 - (parents.length > 1 ? 14 : 10);
    for (const id of parents) {
      const p = pos(id);
      edges.push({ x1: p.x, y1: p.y + NODE_H / 2, x2: p.x, y2: bar, childIds: [c.id] });
      edges.push({ x1: p.x, y1: bar, x2: at.x, y2: bar, childIds: [c.id] });
    }
    edges.push({ x1: at.x, y1: bar, x2: at.x, y2: at.y - NODE_H / 2, childIds: [c.id] });
    if (parents.length > 1) unions.push({ key: c.id, parentIds: parents, childIds: [c.id], cx: at.x, cy: bar });
  }
  const bars = [];
  for (const c of shown) {
    const top = pos(c.id).y + NODE_H / 2, bottom = yAt.get(endOf2(c));
    const kids = (_c = homeKids.get(c.id)) != null ? _c : [];
    const clear = !kids.length || endOf2(c) > Math.max(...kids.map((k) => years.get(k.id)));
    if (clear && bottom > top) bars.push({ id: c.id, x: cx.get(c.id), top, bottom });
  }
  const nowY = yAt.get(world.now);
  const starts = world.ages.filter((a) => a.from < world.now).sort((a, b) => a.from - b.from);
  const bands = starts.map((a, i) => ({
    label: `${a.label}, from ${a.from}`,
    top: a.from <= first ? 0 : yAt.get(a.from),
    bottom: starts[i + 1] ? starts[i + 1].from <= first ? 0 : yAt.get(starts[i + 1].from) : nowY
  })).filter((b) => b.bottom > b.top);
  const nodes = shown.map((c) => ({ id: c.id, name: c.name, cx: pos(c.id).x, cy: pos(c.id).y }));
  const layout = {
    width: next - H_GAP,
    height: Math.max(nowY, ...nodes.map((n) => n.cy)) + NODE_H / 2 + PAD * 2,
    nodes,
    unions,
    edges,
    bands,
    bars,
    nowY
  };
  if (undated.length) {
    const side = offsetLayout(layoutFamilyTree(undated), layout.width);
    const down = 24;
    for (const n of side.nodes) layout.nodes.push({ ...n, cy: n.cy + down });
    for (const u of side.unions) layout.unions.push({ ...u, cy: u.cy + down });
    for (const e of side.edges) layout.edges.push({ ...e, y1: e.y1 + down, y2: e.y2 + down });
    layout.undatedX = layout.width;
    layout.width = side.width;
    layout.height = Math.max(layout.height, side.height + down);
  }
  return layout;
}
function renderTimelineBackdrop(canvas, layout, world) {
  var _a;
  const width = ((_a = layout.undatedX) != null ? _a : layout.width) - PAD;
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
  if (layout.undatedX !== void 0) {
    const heading = canvas.createDiv({ text: "No dates yet", cls: "lf-tree-undated" });
    heading.style.left = `${layout.undatedX + PAD}px`;
  }
}
function renderFamilyTreeView(parent, cultures, world, onSelect) {
  var _a, _b, _c, _d, _e, _f, _g;
  if (cultures.length === 0) {
    parent.createEl("p", {
      text: "No cultures yet \u2014 create one on the New or Seeded tab first.",
      cls: "lf-hint"
    });
    return;
  }
  const timeline = cultures.some((c) => c.period) ? layoutTimeline(cultures, world) : null;
  const layout = timeline != null ? timeline : layoutFamilyTree(cultures);
  const byId = new Map(cultures.map((c) => [c.id, c]));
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
      viewBox: `0 0 ${layout.width} ${layout.height}`
    }
  });
  for (const b of (_a = timeline == null ? void 0 : timeline.bars) != null ? _a : []) {
    const status = (_c = (_b = byId.get(b.id)) == null ? void 0 : _b.status) != null ? _c : "living";
    svg.createSvg("line", { cls: ["lf-tree-life", `is-${status}`], attr: { x1: b.x, y1: b.top, x2: b.x, y2: b.bottom } });
  }
  const edgesByChild = /* @__PURE__ */ new Map();
  for (const e of layout.edges) {
    const line = svg.createSvg("line", {
      cls: "lf-tree-edge",
      attr: { x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2 }
    });
    for (const cid of (_d = e.childIds) != null ? _d : []) {
      const list = (_e = edgesByChild.get(cid)) != null ? _e : [];
      list.push(line);
      edgesByChild.set(cid, list);
    }
  }
  for (const u of layout.unions) {
    const mark = canvas.createDiv({ cls: "lf-tree-marriage", text: "\u26AD" });
    mark.style.left = `${u.cx - UNION_R}px`;
    mark.style.top = `${u.cy - UNION_R}px`;
    mark.setAttr("title", "Merged languages");
  }
  for (const n of layout.nodes) {
    const culture = byId.get(n.id);
    const node = canvas.createDiv({ cls: `lf-tree-chip is-${(_f = culture == null ? void 0 : culture.status) != null ? _f : "living"}` });
    node.style.left = `${n.cx - NODE_W / 2}px`;
    node.style.top = `${n.cy - NODE_H / 2}px`;
    node.style.width = `${NODE_W}px`;
    node.style.height = `${NODE_H}px`;
    const when = culture ? periodText(culture, world) : "";
    node.setAttr("title", when ? `${n.name}: ${when}` : n.name);
    const label = node.createSpan({ text: n.name, cls: "lf-tree-chip-label" });
    if (culture == null ? void 0 : culture.period) node.createSpan({ text: String(culture.period.from), cls: "lf-tree-chip-year" });
    fitChipLabel(label, node);
    const parentLines = (_g = edgesByChild.get(n.id)) != null ? _g : [];
    node.addEventListener("mouseenter", () => {
      for (const line of parentLines) {
        line.classList.add("is-highlighted");
        svg.appendChild(line);
      }
    });
    node.addEventListener("mouseleave", () => {
      for (const line of parentLines) line.classList.remove("is-highlighted");
    });
    node.onclick = () => onSelect(n.id);
  }
}
function fitChipLabel(label, chip, maxPx = 13, minPx = 7) {
  let size = maxPx;
  label.style.fontSize = `${size}px`;
  while (size > minPx && label.scrollWidth > chip.clientWidth - 16) {
    size -= 0.5;
    label.style.fontSize = `${size}px`;
  }
}

// src/main.ts
var DEFAULT_SETTINGS = {
  folder: "LanguageForge",
  batchSize: 12,
  showPronunciation: true,
  insertFormat: "list"
};
function sanitiseNoteName(name) {
  return name.replace(/[\\/:*?"<>|#^[\]]/g, "").trim() || "Untitled";
}
function* markdownFilesInFolder(folder) {
  for (const child of folder.children) {
    if (child instanceof import_obsidian.TFolder) {
      yield* markdownFilesInFolder(child);
    } else if (child instanceof import_obsidian.TFile && child.extension === "md") {
      yield child;
    }
  }
}
function elevateStackedModal(modal) {
  const open = Array.from(document.querySelectorAll(
    ".modal-container.lf-stacked-modal-nested, .modal-container.lf-stacked-modal-container"
  ));
  const aboveNested = open.some((el) => el.classList.contains("lf-stacked-modal-nested"));
  modal.containerEl.addClass(aboveNested ? "lf-stacked-modal-over" : "lf-stacked-modal-nested");
}
var LanguageForgePlugin = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.data = { settings: { ...DEFAULT_SETTINGS }, cultures: [], contactEdges: [], world: defaultWorld() };
    this.dataChangeListeners = /* @__PURE__ */ new Set();
  }
  async onload() {
    var _a, _b, _c, _d;
    const stored = await this.loadData();
    if (stored) {
      this.data.settings = { ...DEFAULT_SETTINGS, ...(_a = stored.settings) != null ? _a : {} };
      this.data.cultures = (_b = stored.cultures) != null ? _b : [];
      this.data.contactEdges = (_c = stored.contactEdges) != null ? _c : [];
      this.data.world = (_d = stored.world) != null ? _d : defaultWorld();
    }
    let migrated = false;
    for (const c of this.data.cultures) {
      if (ensureCultureClasses(c)) migrated = true;
    }
    if (migrated) await this.persist();
    this.addCommand({
      id: "create-culture",
      name: "Create a culture",
      callback: () => new CreateLanguageModal(this.app, this).open()
    });
    this.addCommand({
      id: "create-culture-from-names",
      name: "Create a culture from names you already have",
      callback: () => new CreateLanguageModal(this.app, this, "seeded").open()
    });
    this.addCommand({
      id: "generate-names",
      name: "Generate names",
      callback: () => this.openGenerate()
    });
    this.addCommand({
      id: "derive-culture",
      name: "Derive a descendant language",
      callback: () => {
        if (this.data.cultures.length === 0) {
          new import_obsidian.Notice("No cultures yet \u2014 create one first.");
          new CreateLanguageModal(this.app, this).open();
          return;
        }
        new CreateLanguageModal(this.app, this, "child").open();
      }
    });
    this.addCommand({
      id: "age-culture",
      name: "Age a language in place",
      callback: () => {
        if (this.data.cultures.length === 0) {
          new import_obsidian.Notice("No cultures yet \u2014 create one first.");
          return;
        }
        new PickCultureModal(this.app, this, (c) => new AgeCultureModal(this.app, this, c).open(), "Age this").open();
      }
    });
    this.addCommand({
      id: "add-ancestor",
      name: "Give a language an ancestor",
      callback: () => {
        const roots = this.data.cultures.filter((c) => {
          var _a2;
          return !((_a2 = c.parentIds) == null ? void 0 : _a2.length);
        });
        if (roots.length === 0) {
          new import_obsidian.Notice("No cultures yet \u2014 create one first.");
          return;
        }
        new PickCultureModal(this.app, this, (c) => new AncestorModal(this.app, this, c, () => {
          new FamilyTreeModal(this.app, this).open();
        }).open(), "Choose", roots).open();
      }
    });
    this.addCommand({
      id: "create-contact-edge",
      name: "Connect two languages via contact",
      callback: () => {
        if (this.data.cultures.length < 2) {
          new import_obsidian.Notice("Need at least two languages to connect.");
          return;
        }
        new CreateLanguageModal(this.app, this, "child", void 0, "contact").open();
      }
    });
    this.addCommand({
      id: "view-family-tree",
      name: "View language family tree",
      callback: () => {
        if (this.data.cultures.length === 0) {
          new import_obsidian.Notice("No cultures yet \u2014 create one first.");
          return;
        }
        new FamilyTreeModal(this.app, this).open();
      }
    });
    this.addCommand({
      id: "save-culture-card",
      name: "Save a culture card as a note",
      callback: () => {
        if (this.data.cultures.length === 0) {
          new import_obsidian.Notice("No cultures yet.");
          return;
        }
        new PickCultureModal(this.app, this, async (c) => {
          await this.openCulturePage(c);
          new import_obsidian.Notice(`Saved language page for ${c.name}`);
        }, "Open page").open();
      }
    });
    this.addCommand({
      id: "import-names",
      name: "Import names into a language",
      callback: () => {
        if (this.data.cultures.length === 0) {
          new import_obsidian.Notice("No cultures yet \u2014 create one first.");
          new CreateLanguageModal(this.app, this).open();
          return;
        }
        new PickCultureModal(this.app, this, (c) => {
          new ImportNamesModal(this.app, this, c).open();
        }, "Import into\u2026").open();
      }
    });
    this.addCommand({
      id: "edit-languages",
      name: "Edit languages",
      callback: () => new CreateLanguageModal(this.app, this, "edit").open()
    });
    this.addCommand({
      id: "languages-hub",
      name: "Create a language",
      callback: () => new CreateLanguageModal(this.app, this).open()
    });
    this.addRibbonIcon("tree-deciduous", "languageForge: Languages", () => {
      new FamilyTreeModal(this.app, this).open();
    });
    this.addRibbonIcon("sparkles", "languageForge: Generate names", () => {
      this.openGenerate();
    });
    this.addSettingTab(new LanguageForgeSettingTab(this.app, this));
  }
  openGenerate(opts) {
    if (this.data.cultures.length === 0) {
      new import_obsidian.Notice("No cultures yet \u2014 create one first.");
      new FamilyTreeModal(this.app, this).open();
      return;
    }
    new GenerateModal(this.app, this, opts).open();
  }
  async persist() {
    await this.saveData(this.data);
  }
  notePathFor(culture) {
    const folder = (0, import_obsidian.normalizePath)(this.data.settings.folder.replace(/\/+$/, ""));
    return (0, import_obsidian.normalizePath)(`${folder}/${sanitiseNoteName(culture.name)}.md`);
  }
  glossaryPathFor(culture) {
    const folder = (0, import_obsidian.normalizePath)(this.data.settings.folder.replace(/\/+$/, ""));
    return (0, import_obsidian.normalizePath)(`${folder}/${sanitiseNoteName(culture.name)} Glossary.md`);
  }
  findCultureNote(culture) {
    var _a, _b;
    const expected = this.notePathFor(culture);
    const byPath = this.app.vault.getAbstractFileByPath(expected);
    if (byPath instanceof import_obsidian.TFile) return byPath;
    const folderPath = (0, import_obsidian.normalizePath)(this.data.settings.folder.replace(/\/+$/, ""));
    const folder = this.app.vault.getAbstractFileByPath(folderPath);
    if (!(folder instanceof import_obsidian.TFolder)) return null;
    for (const f of markdownFilesInFolder(folder)) {
      const cache = this.app.metadataCache.getFileCache(f);
      const id = (_a = cache == null ? void 0 : cache.frontmatter) == null ? void 0 : _a["lf-id"];
      const kind = (_b = cache == null ? void 0 : cache.frontmatter) == null ? void 0 : _b["lf-kind"];
      if ((id === culture.id || String(id) === culture.id) && kind !== "glossary") return f;
    }
    return null;
  }
  findGlossaryNote(culture) {
    var _a, _b;
    const expected = this.glossaryPathFor(culture);
    const byPath = this.app.vault.getAbstractFileByPath(expected);
    if (byPath instanceof import_obsidian.TFile) return byPath;
    const folderPath = (0, import_obsidian.normalizePath)(this.data.settings.folder.replace(/\/+$/, ""));
    const folder = this.app.vault.getAbstractFileByPath(folderPath);
    if (!(folder instanceof import_obsidian.TFolder)) return null;
    for (const f of markdownFilesInFolder(folder)) {
      const cache = this.app.metadataCache.getFileCache(f);
      const id = (_a = cache == null ? void 0 : cache.frontmatter) == null ? void 0 : _a["lf-id"];
      const kind = (_b = cache == null ? void 0 : cache.frontmatter) == null ? void 0 : _b["lf-kind"];
      if ((id === culture.id || String(id) === culture.id) && kind === "glossary") return f;
    }
    return null;
  }
  hasCulturePage(culture) {
    return !!this.findCultureNote(culture);
  }
  async readCultureDescription(culture) {
    const file = this.findCultureNote(culture);
    if (!file) return "";
    return extractDescriptionFromPage(await this.app.vault.read(file));
  }
  async writeGlossaryNote(culture) {
    var _a;
    const folder = (0, import_obsidian.normalizePath)(this.data.settings.folder.replace(/\/+$/, ""));
    try {
      await this.app.vault.createFolder(folder);
    } catch {
    }
    const existing = this.findGlossaryNote(culture);
    const path = (_a = existing == null ? void 0 : existing.path) != null ? _a : this.glossaryPathFor(culture);
    const prior = existing ? await this.app.vault.read(existing) : void 0;
    const content = renderGlossaryPage(culture, this.data.cultures, prior);
    if (existing) await this.app.vault.modify(existing, content);
    else await this.app.vault.create(path, content);
    return path;
  }
  async writeCultureNote(culture) {
    var _a;
    const folder = (0, import_obsidian.normalizePath)(this.data.settings.folder.replace(/\/+$/, ""));
    try {
      await this.app.vault.createFolder(folder);
    } catch {
    }
    const existing = this.findCultureNote(culture);
    const path = (_a = existing == null ? void 0 : existing.path) != null ? _a : this.notePathFor(culture);
    const prior = existing ? await this.app.vault.read(existing) : void 0;
    const content = renderLanguagePage(culture, this.data.cultures, prior, this.data.world);
    if (existing) await this.app.vault.modify(existing, content);
    else await this.app.vault.create(path, content);
    await this.writeGlossaryNote(culture);
    return path;
  }
  async openCulturePage(culture) {
    const path = await this.writeCultureNote(culture);
    const file = this.app.vault.getAbstractFileByPath(path);
    if (file instanceof import_obsidian.TFile) await this.app.workspace.getLeaf(false).openFile(file);
  }
  async renameCultureAndNote(culture, newName, translatedName) {
    const trimmed = newName.trim();
    if (!trimmed) {
      new import_obsidian.Notice("Name can't be empty.");
      return;
    }
    if (this.data.cultures.some((c) => c.id !== culture.id && c.name.toLowerCase() === trimmed.toLowerCase())) {
      new import_obsidian.Notice("A culture with that name already exists.");
      return;
    }
    const file = this.findCultureNote(culture);
    const glossFile = this.findGlossaryNote(culture);
    renameCulture(culture, trimmed, translatedName);
    this.upsertCulture(culture);
    await this.persist();
    if (file instanceof import_obsidian.TFile) {
      const dest = this.notePathFor(culture);
      if (file.path !== dest) {
        try {
          await this.app.fileManager.renameFile(file, dest);
        } catch (e) {
          new import_obsidian.Notice(`Renamed culture but file rename failed: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
    }
    if (glossFile instanceof import_obsidian.TFile) {
      const dest = this.glossaryPathFor(culture);
      if (glossFile.path !== dest) {
        try {
          await this.app.fileManager.renameFile(glossFile, dest);
        } catch (e) {
          new import_obsidian.Notice(`Glossary rename failed: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
    }
    if (file || glossFile) await this.writeCultureNote(culture);
  }
  /** Subscribe to culture-data changes (create / edit / rename). Returns an unsubscribe fn. */
  onDataChanged(fn) {
    this.dataChangeListeners.add(fn);
    return () => {
      this.dataChangeListeners.delete(fn);
    };
  }
  notifyDataChanged() {
    for (const fn of this.dataChangeListeners) {
      try {
        fn();
      } catch (e) {
        console.error("languageForge: data-change listener failed", e);
      }
    }
  }
  upsertCulture(...cultures) {
    for (const culture of cultures) {
      const i = this.data.cultures.findIndex((c) => c.id === culture.id);
      if (i >= 0) this.data.cultures[i] = culture;
      else this.data.cultures.push(culture);
    }
    this.notifyDataChanged();
  }
  childrenOf(culture) {
    return this.data.cultures.filter((c) => {
      var _a;
      return (_a = c.parentIds) == null ? void 0 : _a.includes(culture.id);
    });
  }
  /** Save a new language. A later stage also closes the earlier one. */
  async acceptCulture(culture) {
    const earlier = culture.relation === "stage" ? this.data.cultures.find((c) => {
      var _a;
      return c.id === ((_a = culture.parentIds) == null ? void 0 : _a[0]);
    }) : void 0;
    if (earlier) closeForStage(earlier, culture);
    this.upsertCulture(culture);
    await this.persist();
    if (earlier && this.hasCulturePage(earlier)) await this.writeCultureNote(earlier);
  }
  /** Save a language's new ancestor. The language's own words do not change. */
  async acceptAncestor(cultures, childId) {
    this.data.cultures = cultures;
    this.notifyDataChanged();
    await this.persist();
    const child = cultures.find((c) => c.id === childId);
    if (child && this.hasCulturePage(child)) await this.writeCultureNote(child);
  }
  /** Remove a language and its descendants. Notes in the vault are left alone. */
  async deleteLanguage(culture) {
    this.data.cultures = removeLanguage(this.data.cultures, culture.id);
    const kept = new Set(this.data.cultures.map((c) => c.id));
    this.data.contactEdges = this.data.contactEdges.filter((e) => kept.has(e.donorId) && kept.has(e.borrowerId));
    this.notifyDataChanged();
    await this.persist();
  }
  /** Returns what is wrong, or null once saved. */
  async setWorld(world) {
    const problem = checkWorld(world, this.data.cultures);
    if (problem) return problem;
    this.data.world = world;
    this.notifyDataChanged();
    await this.persist();
    return null;
  }
};
var MOODS = [
  { value: "harsh", label: "Harsh \u2014 clipped, forceful (Kordrak)" },
  { value: "soft", label: "Soft \u2014 smooth, flowing (Elowen)" },
  { value: "bright", label: "Bright \u2014 sharp, keen (Sisen)" },
  { value: "grand", label: "Grand \u2014 weighty, old (Aromoran)" },
  { value: "exotic", label: "Exotic \u2014 foreign but readable (Zaeneir)" }
];
var ENVIRONMENTS = ["none", "coastal", "mountain", "forest", "desert", "urban"];
var DRIFT_LEVELS = [
  { value: "dialect", label: "Dialect \u2014 light drift, clearly the same tongue" },
  { value: "sister", label: "Sister language \u2014 moderate drift, kin but distinct" },
  { value: "distant", label: "Distant cousin \u2014 heavy drift, related if you look closely" }
];
var DRIFT_PACK_LABELS = {
  romance_softening: "Romance softening",
  celtic_lenition: "Celtic lenition",
  vowel_melting: "Vowel melting",
  syllable_erosion: "Syllable erosion",
  vowel_shift: "Vowel shift",
  germanic_hardening: "Germanic hardening"
};
var DRIFT_STAGE_TEXT = {
  early: "its early wave",
  middle: "its middle wave",
  late: "its late wave"
};
function forecastText(parent, packIds, amount) {
  const f = forecastDrift(parent, packIds, amount);
  return `This would change about ${Math.round(f.share * 100)}% of ${parent.name}'s words, starting from ${DRIFT_STAGE_TEXT[f.stage]}: ${f.stageDescription}`;
}
function descentPackIds() {
  return Object.keys(DRIFT_PACKS).filter((id) => DRIFT_PACKS[id].appliesTo === "descent");
}
var CONTACT_TYPES = [
  { value: "prestige", label: "Prestige \u2014 a ruling/administrative tongue lends downward" },
  { value: "substrate", label: "Substrate \u2014 the conquered tongue survives underneath" },
  { value: "adstrate", label: "Adstrate \u2014 neighbours trading as equals" }
];
var CONTACT_STRENGTHS = [
  { value: 0.2, label: "Light" },
  { value: 0.5, label: "Moderate" },
  { value: 0.8, label: "Heavy" }
];
var CONTACT_DOMAINS = ["administration", "religion", "warfare", "trade", "place-features"];
function addTraditionSetting(parent, current, onChange) {
  new import_obsidian.Setting(parent).setName("Naming tradition").setDesc("Optional. Shapes names like a real-world culture's: two-part given names, patronymics, epithets, and place-name endings. None keeps the plain generator.").addDropdown((d) => {
    d.addOption("", "None (plain generator)");
    for (const [id, t] of Object.entries(NAMING_TRADITIONS)) d.addOption(id, t.label);
    d.setValue(current && NAMING_TRADITIONS[current] ? current : "").onChange((v) => onChange(v || void 0));
  });
}
function culturesByGeneration(cultures) {
  var _a, _b;
  const map = /* @__PURE__ */ new Map();
  for (const c of cultures) {
    const g = (_a = c.generation) != null ? _a : 0;
    const list = (_b = map.get(g)) != null ? _b : [];
    list.push(c);
    map.set(g, list);
  }
  return [...map.entries()].sort((a, b) => a[0] - b[0]).map(([gen, list]) => ({
    gen,
    cultures: list.slice().sort((a, b) => a.name.localeCompare(b.name))
  }));
}
function resolveGenTab(preferred, cultures, fallback = "oldest") {
  const groups = culturesByGeneration(cultures);
  if (groups.length === 0) return 0;
  if (preferred !== null && groups.some((g) => g.gen === preferred)) return preferred;
  return fallback === "newest" ? groups[groups.length - 1].gen : groups[0].gen;
}
function mountGenSubTabs(parent, cultures, activeGen, onSelect, order = "asc") {
  var _a;
  const groups = culturesByGeneration(cultures);
  const tabGroups = order === "desc" ? [...groups].reverse() : groups;
  const resolved = activeGen;
  const tabs = parent.createDiv({ cls: "lf-tabs lf-subtabs" });
  for (const g of tabGroups) {
    const btn = tabs.createEl("button", {
      text: `Gen ${g.gen}`,
      cls: "lf-tab" + (g.gen === resolved ? " is-active" : "")
    });
    btn.onclick = () => onSelect(g.gen);
  }
  const pane = parent.createDiv({ cls: "lf-subtab-pane" });
  const active = groups.find((g) => g.gen === resolved);
  return { activeGen: resolved, pane, cultures: (_a = active == null ? void 0 : active.cultures) != null ? _a : [] };
}
var RATES = [
  { value: "conservative", label: "Conservative (half the usual pace)" },
  { value: "normal", label: "Normal" },
  { value: "fast", label: "Fast (twice the usual pace)" }
];
var STATUSES = [
  { value: "living", label: "Living" },
  { value: "dead", label: "Dead" },
  { value: "liturgical", label: "Liturgical (ritual or scholarly use only)" }
];
function defaultStartYear(parent, world) {
  var _a;
  return parent.period ? String(Math.min((_a = parent.period.to) != null ? _a : world.now, world.now, parent.period.from + 500)) : "";
}
var CreateLanguageModal = class extends import_obsidian.Modal {
  constructor(app, plugin, initialTab = "new", parentId, initialChildMode = "branch") {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    super(app);
    this.traits = {
      name: "",
      mood: "soft",
      register: "balanced",
      familiarity: "familiar",
      environment: "none",
      packs: []
    };
    this.pasted = "";
    this.editDescriptions = /* @__PURE__ */ new Map();
    this.editGen = null;
    // Child tab — branch (derive), contact (directed borrowing) or blend (two+ parents -> one child)
    this.childMode = "branch";
    this.blendParentIds = /* @__PURE__ */ new Set();
    this.branchParentId = "";
    this.childName = "";
    this.childDriftLevel = "sister";
    this.childDriftPackId = "";
    this.childSecondPackId = "";
    this.childDriftPackTouched = false;
    this.childSpellingMode = "phonetic";
    this.childEnvironment = "none";
    this.childRelation = "branch";
    this.childFrom = "";
    this.childFromTouched = false;
    this.childRate = "normal";
    // History tab: a proposed family, edited here and saved only on "Create"
    this.historyProtoId = "";
    this.historyStart = "";
    this.historyLiving = 4;
    this.historyExtinct = 1;
    this.historyRate = "normal";
    this.historyPlan = null;
    this.historyEditing = null;
    // Contact mode (Gap 3) — donor lends to borrower
    this.contactDonorId = "";
    this.contactBorrowerId = "";
    this.contactType = "prestige";
    this.contactStrength = 0.5;
    this.contactDomains = /* @__PURE__ */ new Set();
    this.contactPreview = null;
    this.contactPendingEdge = null;
    this.panes = null;
    this.renderedTab = null;
    this.plugin = plugin;
    this.tab = initialTab;
    this.childMode = initialChildMode;
    this.branchParentId = (_b = parentId != null ? parentId : (_a = plugin.data.cultures[0]) == null ? void 0 : _a.id) != null ? _b : "";
    this.contactDonorId = (_d = (_c = plugin.data.cultures[0]) == null ? void 0 : _c.id) != null ? _d : "";
    this.contactBorrowerId = (_h = (_g = (_e = plugin.data.cultures[1]) == null ? void 0 : _e.id) != null ? _g : (_f = plugin.data.cultures[0]) == null ? void 0 : _f.id) != null ? _h : "";
    this.childDriftPackId = this.defaultChildPack();
  }
  defaultChildPack() {
    var _a;
    const firstParent = this.plugin.data.cultures.find((c) => c.id === this.branchParentId);
    return firstParent ? suggestDriftPack(firstParent) : (_a = descentPackIds()[0]) != null ? _a : "";
  }
  takenNames() {
    return this.plugin.data.cultures.map((c) => c.name);
  }
  mintName(source) {
    return mintLanguageName(source, this.takenNames());
  }
  /** The chosen pack, plus the optional second one. */
  childPackIds() {
    return [.../* @__PURE__ */ new Set([this.childDriftPackId, this.childSecondPackId])].filter((id) => id !== "");
  }
  onOpen() {
    this.modalEl.addClass("lf-languages-modal");
    this.render();
  }
  render() {
    var _a, _b;
    const { contentEl } = this;
    const scroll = this.renderedTab === this.tab ? (_b = (_a = this.panes) == null ? void 0 : _a.scrollTop) != null ? _b : 0 : 0;
    contentEl.empty();
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: "Languages", cls: "lf-modal-title" });
    const tabs = contentEl.createDiv({ cls: "lf-tabs" });
    const panes = contentEl.createDiv({ cls: "lf-tab-panes" });
    const footer = contentEl.createDiv({ cls: "lf-modal-footer" });
    const defs = [
      { id: "new", label: "New" },
      { id: "seeded", label: "Seeded" },
      { id: "child", label: "Child" },
      { id: "history", label: "History" },
      { id: "edit", label: "Edit" }
    ];
    for (const d of defs) {
      const btn = tabs.createEl("button", {
        text: d.label,
        cls: "lf-tab" + (this.tab === d.id ? " is-active" : "")
      });
      btn.onclick = () => {
        this.tab = d.id;
        this.render();
      };
    }
    if (this.tab === "new") this.renderNewTab(panes, footer);
    else if (this.tab === "seeded") this.renderSeededTab(panes, footer);
    else if (this.tab === "child") this.renderChildTab(panes, footer);
    else if (this.tab === "history") this.renderHistoryTab(panes, footer);
    else {
      footer.remove();
      void this.renderEditTab(panes);
    }
    this.panes = panes;
    this.renderedTab = this.tab;
    panes.scrollTop = scroll;
  }
  renderNewTab(parent, footer) {
    parent.createEl("p", {
      text: "Choose the sound of a new tongue.",
      cls: "lf-hint"
    });
    this.mountSeedTraits(parent);
    const buttons = new import_obsidian.Setting(footer);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText("Seed the language").setCta().onClick(() => {
      var _a;
      const given = ((_a = this.traits.name) == null ? void 0 : _a.trim()) || "";
      if (given && this.plugin.data.cultures.some((c) => c.name.toLowerCase() === given.toLowerCase())) {
        new import_obsidian.Notice("A culture with that name already exists.");
        return;
      }
      const env = this.traits.environment === "none" ? "\u2014" : this.traits.environment;
      const culture = seedCulture({ ...this.traits, name: given || void 0, environment: env });
      this.close();
      new CultureCardModal(this.app, this.plugin, culture, true).open();
    }));
  }
  renderSeededTab(parent, footer) {
    parent.createEl("p", {
      text: "Paste romanised names or a short paragraph. Latin letters only \u2014 the language bends to match.",
      cls: "lf-hint"
    });
    const area = parent.createEl("textarea", { cls: "lf-seeded-textarea" });
    area.rows = 12;
    area.placeholder = "Kaelith, Veyra, Kaeloth\n\u2014 or \u2014\nThe sisters were called Elowen and Maeriel.";
    area.value = this.pasted;
    area.addEventListener("input", () => {
      this.pasted = area.value;
    });
    this.mountSeedTraits(parent);
    const buttons = new import_obsidian.Setting(footer);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText("Seed from text").setCta().onClick(() => {
      var _a;
      const parsed = parseImportInput(this.pasted);
      if (parsed.candidates.length < 2) {
        new import_obsidian.Notice("Paste at least two romanised names (or a paragraph that contains them).");
        return;
      }
      const given = ((_a = this.traits.name) == null ? void 0 : _a.trim()) || "";
      if (given && this.plugin.data.cultures.some((c) => c.name.toLowerCase() === given.toLowerCase())) {
        new import_obsidian.Notice("A culture with that name already exists.");
        return;
      }
      const name = given || parsed.candidates[0] + "-kin";
      const culture = reverseSeedCulture(name, parsed.candidates, {
        mood: this.traits.mood,
        register: this.traits.register,
        familiarity: this.traits.familiarity,
        environment: this.traits.environment,
        packs: [...this.traits.packs],
        traditionId: this.traits.traditionId
      });
      this.close();
      new CultureCardModal(this.app, this.plugin, culture, true).open();
    }));
  }
  /** Shared New / Seeded trait controls — both tabs bind the same `this.traits`. */
  mountSeedTraits(parent) {
    new import_obsidian.Setting(parent).setName("Culture name").setDesc("Optional. Blank \u2192 a name minted from this culture's own sounds (New) or from the paste (Seeded).").addText((t) => {
      var _a;
      return t.setPlaceholder("Velari (or leave blank)").setValue((_a = this.traits.name) != null ? _a : "").onChange((v) => this.traits.name = v.trim());
    });
    new import_obsidian.Setting(parent).setName("Sound").setDesc("The phonaesthetic mood of the language.").addDropdown((d) => {
      for (const m of MOODS) d.addOption(m.value, m.label);
      d.setValue(this.traits.mood).onChange((v) => this.traits.mood = v);
    });
    new import_obsidian.Setting(parent).setName("Register").setDesc("Ancient names run long with penult stress; modern names run short.").addDropdown((d) => {
      d.addOption("balanced", "Balanced");
      d.addOption("ancient", "Ancient");
      d.addOption("modern", "Modern");
      d.setValue(this.traits.register).onChange((v) => this.traits.register = v);
    });
    new import_obsidian.Setting(parent).setName("Familiarity").setDesc("Familiar samples the curated element packs; alien builds sounds procedurally.").addDropdown((d) => {
      d.addOption("familiar", "Familiar (English-adjacent)");
      d.addOption("alien", "Alien (procedural)");
      d.setValue(this.traits.familiarity).onChange((v) => this.traits.familiarity = v);
    });
    new import_obsidian.Setting(parent).setName("Environment").setDesc("Coastal adds seafaring words, mountain adds highland words, and so on.").addDropdown((d) => {
      for (const e of ENVIRONMENTS) d.addOption(e, e === "none" ? "None in particular" : e[0].toUpperCase() + e.slice(1));
      d.setValue(this.traits.environment).onChange((v) => this.traits.environment = v);
    });
    addTraditionSetting(parent, this.traits.traditionId, (id) => this.traits.traditionId = id);
    new import_obsidian.Setting(parent).setName("Word themes (optional)").setDesc("Core words \u2014 kinship, virtues, nature \u2014 are always on. Stack themes to tilt what names mean.");
    for (const packName of Object.keys(SEMANTIC_PACKS)) {
      if (!SEMANTIC_PACKS[packName].additive) continue;
      new import_obsidian.Setting(parent).setName(packName[0].toUpperCase() + packName.slice(1)).addToggle((t) => t.setValue(this.traits.packs.includes(packName)).onChange((on) => {
        if (on) {
          if (!this.traits.packs.includes(packName)) this.traits.packs.push(packName);
        } else {
          this.traits.packs = this.traits.packs.filter((p) => p !== packName);
        }
      }));
    }
  }
  renderChildTab(parent, footer) {
    if (!this.childDriftPackTouched) this.childDriftPackId = this.defaultChildPack();
    parent.createEl("p", {
      text: "Language aging drifts one parent's sounds into a descendant. Language blending fuses two or more parents into a new mixed language. Language intermixing connects two existing languages: a donor lends vocabulary, reshaped to fit the borrower's mouth.",
      cls: "lf-hint"
    });
    const buttons = new import_obsidian.Setting(footer);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    if (this.plugin.data.cultures.length === 0) {
      parent.createEl("p", { text: "No cultures yet \u2014 create one on the New or Seeded tab first.", cls: "lf-hint" });
      return;
    }
    const genGroups = culturesByGeneration(this.plugin.data.cultures);
    new import_obsidian.Setting(parent).setName("Mode").setDesc("Aging and blending each create a new language. Intermixing links two existing ones without minting a third.").addDropdown((d) => {
      d.addOption("branch", "Language aging");
      d.addOption("blend", "Language blending (two parents, one child)");
      d.addOption("contact", "Language intermixing");
      d.setValue(this.childMode).onChange((v) => {
        this.childMode = v;
        this.contactPreview = null;
        this.contactPendingEdge = null;
        this.render();
      });
    });
    if (this.childMode === "contact") {
      this.renderChildContact(parent, buttons);
      return;
    }
    if (this.childMode === "blend") {
      this.renderChildBlend(parent, buttons);
      return;
    }
    new import_obsidian.Setting(parent).setName("Parent language").setDesc("Grouped by generation \u2014 Gen 0 are roots, higher gens are descendants.").addDropdown((d) => {
      var _a, _b, _c;
      const sel = d.selectEl;
      sel.empty();
      for (const group of genGroups) {
        const og = sel.createEl("optgroup");
        og.label = `Gen ${group.gen}`;
        for (const c of group.cultures) {
          og.createEl("option", { text: c.name, value: c.id });
        }
      }
      if (!this.branchParentId || !this.plugin.data.cultures.some((c) => c.id === this.branchParentId)) {
        this.branchParentId = (_c = (_b = (_a = genGroups[0]) == null ? void 0 : _a.cultures[0]) == null ? void 0 : _b.id) != null ? _c : "";
      }
      d.setValue(this.branchParentId);
      d.onChange((v) => {
        this.branchParentId = v;
        this.render();
      });
    });
    const { world } = this.plugin.data;
    const chosen = this.plugin.data.cultures.find((c) => c.id === this.branchParentId);
    if (chosen && !this.childFromTouched) this.childFrom = defaultStartYear(chosen, world);
    new import_obsidian.Setting(parent).setName("How it comes about").setDesc("A branch splits off and leaves its parent as it was. A later stage is the parent itself, some centuries on, so the parent stops being spoken.").addDropdown((d) => {
      d.addOption("branch", "A branch");
      d.addOption("stage", "A later stage of the same language");
      d.setValue(this.childRelation).onChange((v) => this.childRelation = v);
    });
    this.mountChildCommonControls(parent, chosen);
    buttons.addButton((b) => b.setButtonText("Derive language").setCta().onClick(() => {
      var _a;
      const overrides = this.childOverrides();
      const parentCulture = this.plugin.data.cultures.find((c) => c.id === this.branchParentId);
      if (!parentCulture) {
        new import_obsidian.Notice("Pick a parent language first.");
        return;
      }
      const from = parentCulture.period ? parseYear(this.childFrom) : void 0;
      if (from === null) {
        new import_obsidian.Notice("Give the starting year as a whole number, such as 450 or -1200.");
        return;
      }
      const siblings = this.plugin.childrenOf(parentCulture);
      const problem = (_a = from !== void 0 ? checkDates({ from }, world, [parentCulture]) : null) != null ? _a : this.childRelation === "stage" ? checkStage(parentCulture, from, siblings) : null;
      if (problem) {
        new import_obsidian.Notice(problem);
        return;
      }
      let name = this.childName.trim();
      if (!name) name = this.childRelation === "stage" ? suggestStageName(parentCulture, world, this.takenNames(), from) : this.mintName(parentCulture);
      else if (this.plugin.data.cultures.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
        new import_obsidian.Notice("A culture with that name already exists.");
        return;
      }
      const culture = deriveInTime(parentCulture, {
        name,
        relation: this.childRelation,
        from,
        rate: this.childRate,
        drift: this.childDriftLevel,
        packIds: this.childPackIds(),
        overrides,
        spelling: this.childSpellingMode
      });
      const twin = this.plugin.data.cultures.find((c) => {
        var _a2;
        return ((_a2 = c.parentIds) == null ? void 0 : _a2.length) === 1 && c.parentIds[0] === parentCulture.id && JSON.stringify(c.soundChanges) === JSON.stringify(culture.soundChanges);
      });
      if (twin) new import_obsidian.Notice(`${twin.name} has the same parent and sound changes, so the two will share their words. Pick another pack or drift level to set them apart.`);
      this.close();
      new CultureCardModal(this.app, this.plugin, culture, true).open();
    }));
  }
  /** Name / drift / sound-change pack / spelling / environment — shared by aging and blending;
   *  both bind the same this.child* fields. */
  mountChildCommonControls(parent, forecastFor) {
    new import_obsidian.Setting(parent).setName("New language name").setDesc("Optional. Leave blank to mint a name from the parent tongue's generator.").addText((t) => t.setPlaceholder("Blank \u2192 auto from generator").setValue(this.childName).onChange((v) => this.childName = v.trim()));
    let updatePackHint = () => {
    };
    if (forecastFor == null ? void 0 : forecastFor.period) {
      new import_obsidian.Setting(parent).setName("Begins in").setDesc(`The year its words are recorded from. ${forecastFor.name} begins in ${forecastFor.period.from}, and the years between them set how far it drifts.`).addText((t) => t.setValue(this.childFrom).onChange((v) => {
        this.childFrom = v;
        this.childFromTouched = true;
        updatePackHint();
      }));
      new import_obsidian.Setting(parent).setName("Pace of change").addDropdown((d) => {
        for (const r of RATES) d.addOption(r.value, r.label);
        d.setValue(this.childRate).onChange((v) => {
          this.childRate = v;
          updatePackHint();
        });
      });
    } else {
      new import_obsidian.Setting(parent).setName("Drift").setDesc("How far it has diverged from its parent. Give the parent dates (Edit tab) to set this in years instead.").addDropdown((d) => {
        for (const lvl of DRIFT_LEVELS) d.addOption(lvl.value, lvl.label);
        d.setValue(this.childDriftLevel).onChange((v) => {
          this.childDriftLevel = v;
          updatePackHint();
        });
      });
    }
    const packHint = parent.createEl("p", { cls: "lf-hint" });
    updatePackHint = () => {
      var _a;
      const pack = DRIFT_PACKS[this.childDriftPackId];
      const amount = forecastFor && driftFor(forecastFor, { from: (_a = parseYear(this.childFrom)) != null ? _a : void 0, rate: this.childRate, drift: this.childDriftLevel });
      const forecast = forecastFor && amount ? ` ${forecastText(forecastFor, this.childPackIds(), amount)}` : "";
      packHint.setText(pack ? `${pack.plainDescription} ${pack.why}${forecast}` : "");
    };
    new import_obsidian.Setting(parent).setName("Sound-change pack").setDesc("The kind of sound change this branch undergoes.").addDropdown((d) => {
      var _a;
      for (const id of descentPackIds()) d.addOption(id, (_a = DRIFT_PACK_LABELS[id]) != null ? _a : id);
      d.setValue(this.childDriftPackId).onChange((v) => {
        this.childDriftPackId = v;
        this.childDriftPackTouched = true;
        updatePackHint();
      });
    });
    new import_obsidian.Setting(parent).setName("Second sound-change pack").setDesc("Optional. Runs after the first, for a branch pulled two ways at once.").addDropdown((d) => {
      var _a;
      d.addOption("", "None");
      for (const id of descentPackIds()) d.addOption(id, (_a = DRIFT_PACK_LABELS[id]) != null ? _a : id);
      d.setValue(this.childSecondPackId).onChange((v) => {
        this.childSecondPackId = v;
        updatePackHint();
      });
    });
    updatePackHint();
    new import_obsidian.Setting(parent).setName("Spelling").setDesc("Phonetic respells everything to the worn sound; etymological keeps compound roots more visible.").addDropdown((d) => {
      d.addOption("phonetic", "Phonetic (respell to the worn sound)");
      d.addOption("etymological", "Etymological (keep compound roots visible)");
      d.setValue(this.childSpellingMode).onChange((v) => this.childSpellingMode = v);
    });
    new import_obsidian.Setting(parent).setName("Environment").setDesc("Optional \u2014 adds regional word themes on top of the parent's vocabulary.").addDropdown((d) => {
      for (const e of ENVIRONMENTS) d.addOption(e, e === "none" ? "None in particular" : e[0].toUpperCase() + e.slice(1));
      d.setValue(this.childEnvironment).onChange((v) => this.childEnvironment = v);
    });
  }
  /** Environment choice -> overrides for deriveCulture / mergeCultures. */
  childOverrides() {
    const overrides = {};
    if (this.childEnvironment !== "none") {
      overrides.environment = this.childEnvironment;
      const envPack = ENV_DEFAULT_PACK[this.childEnvironment];
      if (envPack) overrides.packs = [envPack];
    }
    return overrides;
  }
  /** Blend: two or more parents fuse into one new language (mergeCultures). */
  renderChildBlend(parent, buttons) {
    const cultures = this.plugin.data.cultures;
    if (cultures.length < 2) {
      parent.createEl("p", {
        text: "Blending needs at least two languages. Create another one first.",
        cls: "lf-hint"
      });
      return;
    }
    for (const id of [...this.blendParentIds]) {
      if (!cultures.some((c) => c.id === id)) this.blendParentIds.delete(id);
    }
    parent.createEl("p", {
      text: "Pick two or more parents. Their sounds are pooled, words they share blend into hybrid forms, and a light settling drift runs on top.",
      cls: "lf-hint"
    });
    for (const group of culturesByGeneration(cultures)) {
      new import_obsidian.Setting(parent).setName(`Gen ${group.gen}`).setHeading();
      for (const c of group.cultures) {
        new import_obsidian.Setting(parent).setName(c.name).setDesc(c.summary || "").addToggle((t) => t.setValue(this.blendParentIds.has(c.id)).onChange((on) => {
          if (on) this.blendParentIds.add(c.id);
          else this.blendParentIds.delete(c.id);
        }));
      }
    }
    this.mountChildCommonControls(parent);
    buttons.addButton((b) => b.setButtonText("Blend the languages").setCta().onClick(() => {
      const parents = [...this.blendParentIds].map((id) => this.plugin.data.cultures.find((c) => c.id === id)).filter((c) => !!c);
      if (parents.length < 2) {
        new import_obsidian.Notice("Pick at least two parent languages.");
        return;
      }
      let name = this.childName.trim();
      if (!name) name = this.mintName(parents[0]);
      else if (this.plugin.data.cultures.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
        new import_obsidian.Notice("A culture with that name already exists.");
        return;
      }
      const culture = mergeCultures(
        parents,
        name,
        this.childDriftLevel,
        this.childPackIds(),
        this.childOverrides(),
        this.childSpellingMode
      );
      this.close();
      new CultureCardModal(this.app, this.plugin, culture, true).open();
    }));
  }
  renderChildContact(parent, buttons) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    if (this.plugin.data.cultures.length < 2) {
      parent.createEl("p", {
        text: "Intermixing needs at least two languages. Create another on the New or Seeded tab first.",
        cls: "lf-hint"
      });
      return;
    }
    const genGroups = culturesByGeneration(this.plugin.data.cultures);
    if (!this.plugin.data.cultures.some((c) => c.id === this.contactDonorId)) {
      this.contactDonorId = (_c = (_b = (_a = genGroups[0]) == null ? void 0 : _a.cultures[0]) == null ? void 0 : _b.id) != null ? _c : "";
    }
    const donor = this.plugin.data.cultures.find((c) => c.id === this.contactDonorId);
    const donorGen = (_d = donor == null ? void 0 : donor.generation) != null ? _d : 0;
    const peerCultures = ((_f = (_e = genGroups.find((g) => g.gen === donorGen)) == null ? void 0 : _e.cultures) != null ? _f : []).filter((c) => c.id !== this.contactDonorId);
    if (!peerCultures.some((c) => c.id === this.contactBorrowerId)) {
      this.contactBorrowerId = (_h = (_g = peerCultures[0]) == null ? void 0 : _g.id) != null ? _h : "";
    }
    const fillByGeneration = (d, cultures, groupLabel) => {
      const sel = d.selectEl;
      sel.empty();
      if (groupLabel) {
        const og = sel.createEl("optgroup");
        og.label = groupLabel;
        for (const c of cultures) og.createEl("option", { text: c.name, value: c.id });
      } else {
        for (const group of genGroups) {
          const og = sel.createEl("optgroup");
          og.label = `Gen ${group.gen}`;
          for (const c of group.cultures) {
            og.createEl("option", { text: c.name, value: c.id });
          }
        }
      }
    };
    new import_obsidian.Setting(parent).setName("Donor").setDesc("The language that lends vocabulary (primary / prestige side when type is prestige).").addDropdown((d) => {
      fillByGeneration(d, this.plugin.data.cultures);
      d.setValue(this.contactDonorId).onChange((v) => {
        this.contactDonorId = v;
        this.contactPreview = null;
        this.contactPendingEdge = null;
        this.render();
      });
    });
    new import_obsidian.Setting(parent).setName("Borrower").setDesc("Receives reshaped loanwords \u2014 only languages from the donor's generation.").addDropdown((d) => {
      if (peerCultures.length === 0) {
        d.addOption("", "(no other language in this generation)");
        d.setDisabled(true);
      } else {
        fillByGeneration(d, peerCultures, `Gen ${donorGen}`);
        d.setValue(this.contactBorrowerId).onChange((v) => {
          this.contactBorrowerId = v;
          this.contactPreview = null;
          this.contactPendingEdge = null;
        });
      }
    });
    if (peerCultures.length === 0) {
      parent.createEl("p", {
        text: "Pick a donor that shares its generation with at least one other language.",
        cls: "lf-hint"
      });
    }
    new import_obsidian.Setting(parent).setName("Contact type").addDropdown((d) => {
      for (const t of CONTACT_TYPES) d.addOption(t.value, t.label);
      d.setValue(this.contactType).onChange((v) => {
        this.contactType = v;
        this.contactPreview = null;
        this.contactPendingEdge = null;
      });
    });
    new import_obsidian.Setting(parent).setName("Strength").setDesc("How much of the donor's vocabulary crosses \u2014 how heavily one side impacts the other.").addDropdown((d) => {
      for (const s of CONTACT_STRENGTHS) d.addOption(String(s.value), s.label);
      d.setValue(String(this.contactStrength)).onChange((v) => {
        this.contactStrength = Number(v);
        this.contactPreview = null;
        this.contactPendingEdge = null;
      });
    });
    parent.createEl("p", { text: "Which kinds of words cross:", cls: "lf-hint" });
    for (const dom of CONTACT_DOMAINS) {
      new import_obsidian.Setting(parent).setName(dom).addToggle((t) => t.setValue(this.contactDomains.has(dom)).onChange((on) => {
        if (on) this.contactDomains.add(dom);
        else this.contactDomains.delete(dom);
        this.contactPreview = null;
        this.contactPendingEdge = null;
      }));
    }
    if (this.contactPreview) {
      const borrower = this.plugin.data.cultures.find((c) => c.id === this.contactBorrowerId);
      if (borrower) {
        parent.createEl("h3", { text: `Loanwords ${borrower.name} would gain` });
        const grid = parent.createDiv({ cls: "lf-specimens" });
        for (const s of this.contactPreview.samples) {
          const chip = grid.createDiv({ cls: "lf-specimen" });
          chip.createDiv({ text: s.name, cls: "lf-specimen-name" });
          chip.createDiv({ text: s.pronunciation, cls: "lf-specimen-pron" });
        }
        parent.createEl("p", {
          text: `Words: ${this.contactPreview.loanedRoots.map((r) => `${r.form} = ${r.meaning}`).join("  \xB7  ") || "(none survived the borrower's phonotactics)"}`,
          cls: "lf-hint"
        });
      }
    }
    buttons.addButton((b) => {
      b.setButtonText("Preview").setCta().onClick(() => {
        const donorCulture = this.plugin.data.cultures.find((c) => c.id === this.contactDonorId);
        const borrowerCulture = this.plugin.data.cultures.find((c) => c.id === this.contactBorrowerId);
        if (!donorCulture || !borrowerCulture) {
          new import_obsidian.Notice("Pick a donor and a borrower first.");
          return;
        }
        if (donorCulture.id === borrowerCulture.id) {
          new import_obsidian.Notice("Donor and borrower must be different languages.");
          return;
        }
        const edge = {
          id: `${donorCulture.id}->${borrowerCulture.id}::${Date.now().toString(36)}`,
          donorId: donorCulture.id,
          borrowerId: borrowerCulture.id,
          contactType: this.contactType,
          strength: this.contactStrength,
          domains: [...this.contactDomains]
        };
        this.contactPreview = previewContactEdge(donorCulture, borrowerCulture, edge);
        this.contactPendingEdge = edge;
        this.render();
      });
      if (peerCultures.length === 0) b.setDisabled(true);
    });
    if (this.contactPreview) {
      buttons.addButton((b) => b.setButtonText("Save contact edge").onClick(async () => {
        const edge = this.contactPendingEdge;
        if (!edge) return;
        this.plugin.data.contactEdges.push(edge);
        await this.plugin.persist();
        new import_obsidian.Notice("Contact edge saved.");
      }));
      buttons.addButton((b) => b.setButtonText("Add loanwords").onClick(async () => {
        const borrower = this.plugin.data.cultures.find((c) => c.id === this.contactBorrowerId);
        if (!borrower || !this.contactPreview) return;
        if (this.contactPreview.loanedRoots.length === 0) {
          new import_obsidian.Notice("Nothing to add.");
          return;
        }
        acceptLoanedRoots(borrower, this.contactPreview.loanedRoots);
        this.plugin.upsertCulture(borrower);
        await this.plugin.persist();
        await this.plugin.writeCultureNote(borrower);
        new import_obsidian.Notice(`${this.contactPreview.loanedRoots.length} loanword(s) added to ${borrower.name}.`);
      }));
    }
  }
  /** Languages a history can start from: nothing has come from them yet and they never ended. */
  historySources() {
    return this.plugin.data.cultures.filter((c) => {
      var _a;
      return ((_a = c.period) == null ? void 0 : _a.to) === void 0 && this.plugin.childrenOf(c).length === 0;
    });
  }
  renderHistoryTab(parent, footer) {
    var _a;
    const { world, cultures } = this.plugin.data;
    parent.createEl("p", {
      text: "Start from a proto-language and get its whole family, dated, down to the present: groups that split, languages that pass through older stages, and lines that die out. Change whatever you like, then create it. Nothing is saved until you do.",
      cls: "lf-hint"
    });
    const buttons = new import_obsidian.Setting(footer);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    const sources = this.historySources();
    if (sources.length === 0) {
      parent.createEl("p", {
        text: "There is no language to start from. Create one on the New or Seeded tab; it needs to have no descendants yet.",
        cls: "lf-hint"
      });
      return;
    }
    const proto = (_a = sources.find((c) => c.id === this.historyProtoId)) != null ? _a : sources[0];
    this.historyProtoId = proto.id;
    const reset = () => {
      if (!this.historyPlan) return;
      this.historyPlan = null;
      this.render();
    };
    new import_obsidian.Setting(parent).setName("Proto-language").setDesc("The ancestor of the family. Only languages without descendants are listed.").addDropdown((d) => {
      for (const c of sources) d.addOption(c.id, c.name);
      d.setValue(proto.id).onChange((v) => {
        this.historyProtoId = v;
        this.historyPlan = null;
        this.render();
      });
    });
    mountWorldSettings(parent, this.plugin, reset);
    if (proto.period) {
      parent.createEl("p", { text: `${proto.name} begins in ${proto.period.from}, so the history starts there.`, cls: "lf-hint" });
    } else {
      if (!this.historyStart) this.historyStart = String(world.now - 3e3);
      new import_obsidian.Setting(parent).setName("Proto-language spoken from").setDesc("Years before zero are negative.").addText((t) => t.setValue(this.historyStart).onChange((v) => {
        this.historyStart = v;
      }));
    }
    const count = (name, desc, from, to, value, set) => new import_obsidian.Setting(parent).setName(name).setDesc(desc).addDropdown((d) => {
      for (let i = from; i <= to; i++) d.addOption(String(i), String(i));
      d.setValue(String(value)).onChange((v) => set(Number(v)));
    });
    count("Languages spoken today", "How many of its descendants are still living.", 1, 8, this.historyLiving, (n) => this.historyLiving = n);
    count("Lines that died out", "Side branches that end before the present.", 0, 4, this.historyExtinct, (n) => this.historyExtinct = n);
    new import_obsidian.Setting(parent).setName("Pace of change").setDesc("You can change this for a single language afterwards.").addDropdown((d) => {
      for (const r of RATES) d.addOption(r.value, r.label);
      d.setValue(this.historyRate).onChange((v) => this.historyRate = v);
    });
    buttons.addButton((b) => {
      b.setButtonText(this.historyPlan ? "Propose another" : "Propose a history").onClick(() => {
        var _a2, _b, _c, _d;
        const start = (_b = (_a2 = proto.period) == null ? void 0 : _a2.from) != null ? _b : parseYear(this.historyStart);
        if (start === null) {
          new import_obsidian.Notice("Give the starting year as a whole number, such as -2000.");
          return;
        }
        if (this.plugin.data.world.now - start < 100) {
          new import_obsidian.Notice("Leave at least 100 years between the proto-language and the current year.");
          return;
        }
        this.historyPlan = proposeHistory(proto, {
          start,
          living: this.historyLiving,
          extinct: this.historyExtinct,
          rate: this.historyRate,
          seed: Math.random().toString(36).slice(2),
          taken: this.takenNames()
        }, this.plugin.data.world);
        this.historyEditing = null;
        this.render();
        (_d = (_c = this.panes) == null ? void 0 : _c.querySelector(".lf-history-heading")) == null ? void 0 : _d.scrollIntoView();
      });
      if (!this.historyPlan) b.setCta();
    });
    const plan = this.historyPlan;
    if (!plan) return;
    const taken = cultures.filter((c) => c.id !== proto.id).map((c) => c.name);
    this.renderHistoryPlan(parent, proto, plan, taken);
    buttons.addButton((b) => b.setButtonText(`Create ${plan.nodes.length} languages`).setCta().onClick(async () => {
      const problems = checkPlan(proto, plan, world, taken);
      if (problems.length) {
        new import_obsidian.Notice(problems[0].problem);
        return;
      }
      const built = buildHistory(proto, plan);
      this.historyPlan = null;
      this.plugin.upsertCulture(built.proto, ...built.cultures);
      await this.plugin.persist();
      if (this.plugin.hasCulturePage(built.proto)) await this.plugin.writeCultureNote(built.proto);
      this.close();
      new import_obsidian.Notice(`Created ${built.cultures.length} languages from ${proto.name}.`);
      new FamilyTreeModal(this.app, this.plugin).open();
    }));
  }
  /** The proposed family as an indented list. One word is followed through every language. */
  renderHistoryPlan(parent, proto, plan, taken) {
    var _a, _b;
    const { world } = this.plugin.data;
    new import_obsidian.Setting(parent).setName("Proposed history").setHeading().setClass("lf-history-heading");
    const problems = checkPlan(proto, plan, world, taken);
    for (const p of problems) parent.createEl("p", { text: p.problem, cls: "lf-hint lf-problem" });
    const shown = (_b = (_a = proto.roots.map((r, i) => ({ r, i })).filter((x) => x.r.form.length >= 5).sort((a, b) => b.r.weight - a.r.weight)[0]) == null ? void 0 : _a.i) != null ? _b : 0;
    const built = problems.length ? null : buildHistory(proto, plan);
    if (built) {
      parent.createEl("p", { text: `Each line ends with the word for "${proto.roots[shown].meaning}", ${proto.roots[shown].form} in ${proto.name}.`, cls: "lf-hint" });
    }
    const depthOf = (n) => {
      const up = plan.nodes.find((p) => p.key === n.parentKey);
      return up ? depthOf(up) + 1 : 0;
    };
    const list = parent.createDiv({ cls: "lf-history" });
    const mountRow = (n) => {
      const culture = built == null ? void 0 : built.cultures[plan.nodes.indexOf(n)];
      const row = list.createDiv({ cls: "lf-history-row" + (n.status === "living" ? "" : " is-dead") });
      row.style.marginLeft = `${depthOf(n) * 18}px`;
      row.createSpan({ text: n.name, cls: "lf-history-name" });
      const packs = n.packIds.map((id) => {
        var _a2;
        return (_a2 = DRIFT_PACK_LABELS[id]) != null ? _a2 : id;
      }).join(" + ");
      row.createSpan({
        text: [culture ? periodText(culture, world) : `from ${n.from}`, n.relation === "stage" ? "later stage" : "", packs].filter(Boolean).join(" \xB7 "),
        cls: "lf-history-detail"
      });
      if (culture) row.createSpan({ text: culture.roots[shown].form, cls: "lf-history-word" });
      const edit = row.createEl("button", { text: this.historyEditing === n.key ? "Done" : "Change" });
      edit.onclick = () => {
        this.historyEditing = this.historyEditing === n.key ? null : n.key;
        this.render();
      };
      if (this.historyEditing === n.key) this.mountHistoryEditor(list, plan, n);
      for (const kid of plan.nodes.filter((k) => k.parentKey === n.key)) mountRow(kid);
    };
    for (const n of plan.nodes.filter((k) => k.parentKey === null)) mountRow(n);
  }
  mountHistoryEditor(parent, plan, n) {
    const box = parent.createDiv({ cls: "lf-history-editor" });
    new import_obsidian.Setting(box).setName("Name").addText((t) => t.setValue(n.name).onChange((v) => {
      n.name = v;
    }));
    new import_obsidian.Setting(box).setName("Begins in").addText((t) => t.setValue(String(n.from)).onChange((v) => {
      var _a;
      n.from = (_a = parseYear(v)) != null ? _a : n.from;
    }));
    new import_obsidian.Setting(box).setName("Status").addDropdown((d) => {
      for (const s of STATUSES) d.addOption(s.value, s.label);
      d.setValue(n.status).onChange((v) => {
        n.status = v;
        if (n.status === "living") delete n.to;
        this.render();
      });
    });
    if (n.status !== "living" && !plan.nodes.some((k) => k.parentKey === n.key)) {
      new import_obsidian.Setting(box).setName("Ends in").addText((t) => t.setValue(n.to === void 0 ? "" : String(n.to)).onChange((v) => {
        const y = parseYear(v);
        if (y === null) delete n.to;
        else n.to = y;
      }));
    }
    new import_obsidian.Setting(box).setName("Sound-change pack").addDropdown((d) => {
      var _a;
      for (const id of descentPackIds()) d.addOption(id, (_a = DRIFT_PACK_LABELS[id]) != null ? _a : id);
      d.setValue(n.packIds[0]).onChange((v) => {
        n.packIds = [v];
      });
    });
    new import_obsidian.Setting(box).setName("Pace of change").addDropdown((d) => {
      for (const r of RATES) d.addOption(r.value, r.label);
      d.setValue(n.rate).onChange((v) => {
        n.rate = v;
      });
    });
    new import_obsidian.Setting(box).addButton((b) => b.setButtonText("Remove this and its descendants").onClick(() => {
      this.historyPlan = removeFromPlan(plan, n.key);
      this.historyEditing = null;
      this.render();
    })).addButton((b) => b.setButtonText("Apply").setCta().onClick(() => this.render()));
  }
  async renderEditTab(parent) {
    var _a, _b, _c;
    if (this.plugin.data.cultures.length === 0) {
      parent.createEl("p", {
        text: "No languages yet. Create one on the New or Seeded tab.",
        cls: "lf-hint"
      });
      return;
    }
    parent.createEl("p", { text: "Loading\u2026", cls: "lf-hint lf-edit-loading" });
    for (const c of this.plugin.data.cultures) {
      if (!this.editDescriptions.has(c.id)) {
        this.editDescriptions.set(c.id, await this.plugin.readCultureDescription(c));
      }
    }
    if (this.tab !== "edit") return;
    parent.empty();
    this.editGen = resolveGenTab(this.editGen, this.plugin.data.cultures, "oldest");
    const { pane, cultures } = mountGenSubTabs(
      parent,
      this.plugin.data.cultures,
      this.editGen,
      (gen) => {
        this.editGen = gen;
        this.render();
      },
      "asc"
    );
    if (cultures.length === 0) {
      pane.createEl("p", { text: "No languages in this generation.", cls: "lf-hint" });
      return;
    }
    for (const c of cultures) {
      const block = pane.createDiv({ cls: "lf-gen-row" });
      block.createEl("h3", { text: c.name, cls: "lf-gen-name" });
      block.createEl("p", {
        text: ((_a = c.summary) == null ? void 0 : _a.trim()) || "\u2014",
        cls: "lf-gen-summary"
      });
      const when = periodText(c, this.plugin.data.world);
      if (when) block.createEl("p", { text: `Spoken: ${when}.`, cls: "lf-gen-summary" });
      const desc = (_b = this.editDescriptions.get(c.id)) == null ? void 0 : _b.trim();
      block.createEl("p", {
        text: desc || "No description yet \u2014 add one under ## Description on the language page.",
        cls: "lf-gen-notes"
      });
      const row = block.createDiv({ cls: "lf-gen-actions" });
      const classBtn = row.createEl("button", { text: "Classes" });
      classBtn.onclick = () => {
        this.close();
        new NameClassesModal(this.app, this.plugin, c).open();
      };
      const renameBtn = row.createEl("button", { text: "Rename" });
      renameBtn.onclick = () => {
        new RenameCultureModal(this.app, this.plugin, c, async (name, translated) => {
          await this.plugin.renameCultureAndNote(c, name, translated);
          this.editDescriptions.delete(c.id);
          this.render();
        }).open();
      };
      const datesBtn = row.createEl("button", { text: "Dates" });
      datesBtn.onclick = () => new DatesModal(this.app, this.plugin, c, () => this.render()).open();
      if (!((_c = c.parentIds) == null ? void 0 : _c.length)) {
        const ancestorBtn = row.createEl("button", { text: "Add ancestor" });
        ancestorBtn.onclick = () => new AncestorModal(this.app, this.plugin, c, () => this.render()).open();
      }
      const deleteBtn = row.createEl("button", { text: "Delete" });
      deleteBtn.onclick = () => new DeleteLanguageModal(this.app, this.plugin, c, () => this.render()).open();
      row.createDiv({ cls: "lf-gen-spacer" });
      const hasPage = this.plugin.hasCulturePage(c);
      const pageBtn = row.createEl("button", { text: hasPage ? "Page exists" : "Create page" });
      if (hasPage) {
        pageBtn.disabled = true;
        pageBtn.setAttr("title", "A language page already exists for this culture.");
      } else {
        pageBtn.onclick = async () => {
          await this.plugin.openCulturePage(c);
          this.editDescriptions.set(c.id, await this.plugin.readCultureDescription(c));
          this.render();
        };
      }
    }
  }
  onClose() {
    this.contentEl.empty();
  }
};
var CultureCardModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture, isNew, opts) {
    super(app);
    this.plugin = plugin;
    this.culture = culture;
    this.isNew = isNew;
    this.hostModal = opts == null ? void 0 : opts.hostModal;
    this.onDismiss = opts == null ? void 0 : opts.onDismiss;
  }
  render() {
    var _a, _b;
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("languageforge-modal");
    const card = makeCultureCard(this.culture);
    const titleRow = contentEl.createDiv({ cls: "lf-card-title-row" });
    titleRow.createEl("h2", { text: this.culture.name });
    if ((_a = this.culture.translatedName) == null ? void 0 : _a.trim()) {
      contentEl.createEl("p", {
        text: this.culture.translatedName.trim(),
        cls: "lf-translated-name"
      });
    }
    contentEl.createEl("p", { text: card.summary, cls: "lf-onebreath" });
    const when = periodText(this.culture, this.plugin.data.world);
    if (when) contentEl.createEl("p", { text: `Spoken: ${when}.`, cls: "lf-hint" });
    if ((_b = this.culture.fromNames) == null ? void 0 : _b.length) {
      contentEl.createEl("p", {
        text: `Seeded from: ${this.culture.fromNames.join(", ")}`,
        cls: "lf-hint"
      });
    }
    const grid = contentEl.createDiv({ cls: "lf-specimens lf-specimens-card" });
    const main = grid.createDiv({ cls: "lf-specimens-main" });
    for (const s of card.samples.slice(0, 4)) {
      const chip = main.createDiv({ cls: "lf-specimen" });
      chip.createDiv({ text: s.name, cls: "lf-specimen-name" });
      chip.createDiv({ text: s.pronunciation, cls: "lf-specimen-pron" });
      if (s.gloss) chip.createDiv({ text: s.gloss, cls: "lf-chip-gloss" });
      chip.createDiv({ text: s.category, cls: "lf-specimen-cat" });
    }
    const side = grid.createDiv({ cls: "lf-specimens-side" + (this.isNew ? " is-new" : "") });
    const themes = side.createDiv({ cls: "lf-specimen lf-specimen-themes" });
    themes.createDiv({ text: "Word Themes", cls: "lf-themes-heading" });
    const themeList = card.packs.length ? card.packs.map((p) => p[0].toUpperCase() + p.slice(1)).join(" \xB7 ") : "Core only";
    themes.createDiv({ text: themeList, cls: "lf-themes-body" });
    if (!this.isNew) {
      const hasPage = this.plugin.hasCulturePage(this.culture);
      const pageCard = side.createDiv({
        cls: "lf-specimen lf-specimen-page",
        attr: { role: "button", tabindex: "0", title: hasPage ? "Open language page" : "Create language page" }
      });
      pageCard.createDiv({
        text: hasPage ? "Page" : "Create page",
        cls: "lf-page-card-label"
      });
      const openPage = async () => {
        if (hasPage) {
          const host = this.hostModal;
          this.onDismiss = void 0;
          this.close();
          host == null ? void 0 : host.close();
          await this.plugin.openCulturePage(this.culture);
        } else {
          await this.plugin.openCulturePage(this.culture);
          this.render();
        }
      };
      pageCard.onclick = () => {
        void openPage();
      };
      pageCard.onkeydown = (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          void openPage();
        }
      };
    }
    if (card.glossaryPreview.length > 0) {
      const gl = contentEl.createDiv({ cls: "lf-glossary" });
      gl.createSpan({ text: "Words: ", cls: "lf-hint" });
      gl.createSpan({
        text: card.glossaryPreview.map((g) => `${g.form} = ${g.meaning}`).join("  \xB7  "),
        cls: "lf-glossary-items"
      });
    }
    if (this.isNew) {
      const actions = contentEl.createDiv({ cls: "lf-card-actions" });
      const addBtn = (label, onClick, cta = false) => {
        const btn = actions.createEl("button", { text: label });
        if (cta) btn.addClass("mod-cta");
        btn.onclick = () => {
          void onClick();
        };
        return btn;
      };
      addBtn("Cancel", () => {
        this.close();
        new import_obsidian.Notice("Culture discarded \u2014 nothing was saved.");
      });
      addBtn("Accept culture", async () => {
        await this.plugin.acceptCulture(this.culture);
        this.close();
        new import_obsidian.Notice(`${this.culture.name} saved.`);
        new CreatePagePromptModal(this.app, this.plugin, this.culture).open();
      }, true);
    }
  }
  onOpen() {
    var _a, _b;
    if (((_a = this.hostModal) == null ? void 0 : _a.containerEl.hasClass("lf-stacked-modal-container")) || ((_b = this.hostModal) == null ? void 0 : _b.containerEl.hasClass("lf-stacked-modal-nested"))) {
      this.containerEl.addClass("lf-stacked-modal-nested");
    } else {
      this.containerEl.addClass("lf-stacked-modal-container");
    }
    this.render();
  }
  onClose() {
    var _a;
    this.contentEl.empty();
    (_a = this.onDismiss) == null ? void 0 : _a.call(this);
  }
};
var AGES_HELP = "Write ages as a name and a year, such as Old: -500, Modern: 700.";
function mountWorldSettings(parent, plugin, onSaved) {
  const { world } = plugin.data;
  const draft = { now: String(world.now), ages: formatAges(world.ages) };
  const save = async () => {
    const now = parseYear(draft.now), ages = parseAges(draft.ages);
    const problem = now === null ? "Give the current year as a whole number." : ages === null ? AGES_HELP : await plugin.setWorld({ now, ages });
    if (problem) new import_obsidian.Notice(problem);
    else onSaved();
  };
  const onCommit = (input) => input.addEventListener("change", () => {
    void save();
  });
  new import_obsidian.Setting(parent).setName("Current year").setDesc("The present day in your world. Living languages are spoken up to this year.").addText((t) => {
    t.setValue(draft.now).onChange((v) => {
      draft.now = v;
    });
    onCommit(t.inputEl);
  });
  new import_obsidian.Setting(parent).setName("Named ages").setDesc("Each age and the year it starts, separated by commas.").addText((t) => {
    t.setValue(draft.ages).onChange((v) => {
      draft.ages = v;
    });
    onCommit(t.inputEl);
  });
}
var AncestorModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture, onDone) {
    super(app);
    this.name = "";
    this.relation = "branch";
    this.rate = "normal";
    this.drift = "sister";
    this.packTouched = false;
    this.preview = null;
    this.plugin = plugin;
    this.culture = culture;
    this.onDone = onDone;
    this.from = culture.period ? String(culture.period.from - 1e3) : "";
    this.packId = suggestAncestorPack(culture, this.amount());
  }
  year() {
    var _a;
    return this.culture.period ? (_a = parseYear(this.from)) != null ? _a : void 0 : void 0;
  }
  amount() {
    return driftBefore(this.culture, { from: this.year(), rate: this.rate, drift: this.drift });
  }
  onOpen() {
    elevateStackedModal(this);
    this.contentEl.addClass("languageforge-modal");
    this.render();
  }
  render() {
    const { contentEl, culture } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: `An ancestor for ${culture.name}` });
    contentEl.createEl("p", {
      text: `Works backwards from ${culture.name}'s own words to an older language they could have come from. ${culture.name} keeps every word it has. Afterwards you can branch sister languages off the ancestor.`,
      cls: "lf-hint"
    });
    new import_obsidian.Setting(contentEl).setName("Ancestor's name").setDesc("Optional. Leave blank for one based on this language's name.").addText((t) => t.setPlaceholder("Blank for automatic").setValue(this.name).onChange((v) => this.name = v));
    new import_obsidian.Setting(contentEl).setName(`How ${culture.name} came from it`).addDropdown((d) => {
      d.addOption("branch", "It branched off");
      d.addOption("stage", "It is a later stage of the same language");
      d.setValue(this.relation).onChange((v) => this.relation = v);
    });
    const moved = () => {
      if (!this.packTouched) this.packId = suggestAncestorPack(culture, this.amount());
      this.render();
    };
    if (culture.period) {
      new import_obsidian.Setting(contentEl).setName("Ancestor spoken from").setDesc(`${culture.name} begins in ${culture.period.from}. The years between set how different the ancestor is.`).addText((t) => {
        t.setValue(this.from).onChange((v) => {
          this.from = v;
        });
        t.inputEl.addEventListener("change", moved);
      });
      new import_obsidian.Setting(contentEl).setName("Pace of change").addDropdown((d) => {
        for (const r of RATES) d.addOption(r.value, r.label);
        d.setValue(this.rate).onChange((v) => {
          this.rate = v;
          moved();
        });
      });
    } else {
      new import_obsidian.Setting(contentEl).setName("Distance").setDesc("How different the ancestor is. Give this language dates first to set it in years.").addDropdown((d) => {
        for (const lvl of DRIFT_LEVELS) d.addOption(lvl.value, lvl.label);
        d.setValue(this.drift).onChange((v) => {
          this.drift = v;
          moved();
        });
      });
    }
    new import_obsidian.Setting(contentEl).setName("What happened since").setDesc("The sound changes that turned the ancestor's words into today's.").addDropdown((d) => {
      var _a;
      for (const id of descentPackIds()) d.addOption(id, (_a = DRIFT_PACK_LABELS[id]) != null ? _a : id);
      d.setValue(this.packId).onChange((v) => {
        this.packId = v;
        this.packTouched = true;
        this.renderPreview();
      });
    });
    this.preview = contentEl.createDiv();
    this.renderPreview();
    const buttons = new import_obsidian.Setting(contentEl);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText("Add ancestor").setCta().onClick(() => this.save()));
  }
  renderPreview() {
    if (!this.preview) return;
    this.preview.empty();
    const problem = checkAncestor(this.culture, this.year());
    if (problem) {
      this.preview.createEl("p", { text: problem, cls: "lf-hint lf-problem" });
      return;
    }
    const past = reconstruct(this.culture, this.packId, this.amount());
    if (past.share === 0) {
      this.preview.createEl("p", {
        text: `${this.culture.name}'s words rule this one out: they still have the sounds it would have changed. Pick another, or go further back.`,
        cls: "lf-hint lf-problem"
      });
      return;
    }
    const misfits = past.misfits ? ` ${past.misfits} of ${past.words.length} words don't fit and will be marked irregular.` : "";
    this.preview.createEl("p", { text: `About ${Math.round(past.share * 100)}% of its words were different then.${misfits}`, cls: "lf-hint" });
    const list = this.preview.createDiv({ cls: "lf-ancestor-words" });
    for (const { root, form } of past.words.filter((w) => w.form !== w.root.form.toLowerCase()).slice(0, 8)) {
      list.createDiv({ text: `*${form} > ${root.form.toLowerCase()} "${root.meaning}"` });
    }
  }
  async save() {
    const { culture, plugin } = this;
    const from = this.year();
    const problem = checkAncestor(culture, from);
    if (problem) {
      new import_obsidian.Notice(problem);
      return;
    }
    if (reconstruct(culture, this.packId, this.amount()).share === 0) {
      new import_obsidian.Notice(`${culture.name}'s words rule that sound-change pack out. Pick another.`);
      return;
    }
    const taken = plugin.data.cultures.map((c) => c.name);
    const name = this.name.trim() || suggestAncestorName(culture, this.relation, plugin.data.world, taken, from);
    if (taken.some((n) => n.toLowerCase() === name.toLowerCase())) {
      new import_obsidian.Notice("A culture with that name already exists.");
      return;
    }
    const made = addAncestor(plugin.data.cultures, culture, { name, relation: this.relation, from, rate: this.rate, drift: this.drift, packId: this.packId });
    await plugin.acceptAncestor(made.cultures, culture.id);
    this.close();
    new import_obsidian.Notice(`${name} is now the ancestor of ${culture.name}.`);
    this.onDone();
  }
  onClose() {
    this.contentEl.empty();
  }
};
var DatesModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture, onDone) {
    var _a, _b;
    super(app);
    this.plugin = plugin;
    this.culture = culture;
    this.onDone = onDone;
    this.from = culture.period ? String(culture.period.from) : "";
    this.to = ((_a = culture.period) == null ? void 0 : _a.to) === void 0 ? "" : String(culture.period.to);
    this.status = (_b = culture.status) != null ? _b : "living";
  }
  onOpen() {
    elevateStackedModal(this);
    const { contentEl } = this;
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: `Dates for ${this.culture.name}` });
    contentEl.createEl("p", {
      text: `The current year is ${this.plugin.data.world.now}. Changing dates never changes words that already exist; new daughters and stages use the dates to work out how far they drift.`,
      cls: "lf-hint"
    });
    new import_obsidian.Setting(contentEl).setName("Begins in").setDesc("Leave blank for a language without dates.").addText((t) => t.setPlaceholder("-1200").setValue(this.from).onChange((v) => this.from = v));
    new import_obsidian.Setting(contentEl).setName("Ends in").setDesc("Only for a language that is no longer anyone's mother tongue.").addText((t) => t.setValue(this.to).onChange((v) => this.to = v));
    new import_obsidian.Setting(contentEl).setName("Status").addDropdown((d) => {
      for (const s of STATUSES) d.addOption(s.value, s.label);
      d.setValue(this.status).onChange((v) => this.status = v);
    });
    const buttons = new import_obsidian.Setting(contentEl);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText("Save dates").setCta().onClick(() => this.save()));
  }
  async save() {
    const from = this.from.trim() ? parseYear(this.from) : void 0;
    const to = this.to.trim() ? parseYear(this.to) : void 0;
    if (from === null || to === null) {
      new import_obsidian.Notice("Give years as whole numbers, such as 450 or -1200.");
      return;
    }
    if (from === void 0 && to !== void 0) {
      new import_obsidian.Notice("Give a starting year as well.");
      return;
    }
    if (from !== void 0) {
      const parents = this.plugin.data.cultures.filter((c) => {
        var _a;
        return (_a = this.culture.parentIds) == null ? void 0 : _a.includes(c.id);
      });
      const problem = checkDates({ from, to, status: this.status }, this.plugin.data.world, parents, this.plugin.childrenOf(this.culture));
      if (problem) {
        new import_obsidian.Notice(problem);
        return;
      }
      this.culture.period = to === void 0 ? { from } : { from, to };
    } else {
      delete this.culture.period;
    }
    this.culture.status = this.status;
    this.plugin.upsertCulture(this.culture);
    await this.plugin.persist();
    if (this.plugin.hasCulturePage(this.culture)) await this.plugin.writeCultureNote(this.culture);
    this.close();
    this.onDone();
  }
  onClose() {
    this.contentEl.empty();
  }
};
var DeleteLanguageModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture, onDone) {
    super(app);
    this.plugin = plugin;
    this.culture = culture;
    this.onDone = onDone;
  }
  onOpen() {
    elevateStackedModal(this);
    const { contentEl } = this;
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: `Delete ${this.culture.name}?` });
    const others = withDescendants(this.plugin.data.cultures, this.culture.id).filter((c) => c.id !== this.culture.id);
    const survivor = this.plugin.data.cultures.find((c) => {
      var _a;
      return c.id === this.culture.reconstructedFrom && ((_a = c.parentIds) == null ? void 0 : _a.includes(this.culture.id));
    });
    if (survivor) contentEl.createEl("p", { text: `${survivor.name} stays, with all its words. It only loses this ancestor.` });
    contentEl.createEl("p", {
      text: (others.length ? `Everything that comes from it goes too: ${others.map((c) => c.name).join(", ")}. ` : "") + "This cannot be undone. Language pages already in your vault are left where they are."
    });
    const buttons = new import_obsidian.Setting(contentEl);
    buttons.addButton((b) => b.setButtonText("Keep").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText(others.length ? `Delete ${others.length + 1} languages` : "Delete language").setDestructive().onClick(async () => {
      await this.plugin.deleteLanguage(this.culture);
      this.close();
      this.onDone();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var CreatePagePromptModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture) {
    super(app);
    this.plugin = plugin;
    this.culture = culture;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: "Create a language page?" });
    contentEl.createEl("p", {
      text: `Save ${this.culture.name} as a note in your vault (with a linked glossary). You can always create it later from Edit languages or Generate.`,
      cls: "lf-hint"
    });
    const buttons = new import_obsidian.Setting(contentEl);
    buttons.addButton((b) => b.setButtonText("Not now").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText("Create language page").setCta().onClick(async () => {
      this.close();
      await this.plugin.openCulturePage(this.culture);
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var RenameCultureModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture, onDone) {
    var _a;
    super(app);
    this.translated = "";
    this.nameInput = null;
    this.translatedInput = null;
    this.plugin = plugin;
    this.culture = culture;
    this.onDone = onDone;
    this.value = culture.name;
    this.translated = (_a = culture.translatedName) != null ? _a : "";
  }
  setName(name) {
    this.value = name;
    if (this.nameInput) this.nameInput.value = name;
  }
  setTranslated(text) {
    this.translated = text;
    if (this.translatedInput) this.translatedInput.value = text;
  }
  pickDisplayForm(form) {
    const t = form.trim();
    if (!t) return t;
    return t[0].toUpperCase() + t.slice(1);
  }
  onOpen() {
    elevateStackedModal(this);
    this.modalEl.addClass("lf-rename-modal");
    const { contentEl } = this;
    contentEl.addClass("languageforge-modal");
    contentEl.addClass("lf-rename-body");
    const columns = contentEl.createDiv({ cls: "lf-rename-columns" });
    const left = columns.createDiv({ cls: "lf-rename-left" });
    const right = columns.createDiv({ cls: "lf-rename-right" });
    const nameBox = left.createEl("input", {
      cls: "lf-rename-name-input",
      type: "text",
      value: this.value,
      attr: { placeholder: "Language name" }
    });
    this.nameInput = nameBox;
    nameBox.addEventListener("input", () => {
      this.value = nameBox.value;
    });
    nameBox.focus();
    left.createEl("h3", { text: "Name", cls: "lf-rename-field-label" });
    new import_obsidian.Setting(left).setName("Translated name").setDesc("Optional English meaning of this culture's name.").addText((t) => {
      this.translatedInput = t.inputEl;
      t.setPlaceholder("e.g. People of the river").setValue(this.translated).onChange((v) => this.translated = v);
    });
    new import_obsidian.Setting(left).addButton((b) => b.setButtonText("Random word").onClick(() => {
      var _a, _b, _c;
      const roots2 = this.culture.roots;
      let name = "";
      if (roots2.length > 0) {
        const r = roots2[Math.floor(Math.random() * roots2.length)];
        name = this.pickDisplayForm(r.form);
        if (r.meaning) this.setTranslated(r.meaning);
      }
      if (!name) {
        const batch = generateBatch(this.culture, "personal", 1);
        name = (_b = (_a = batch[0]) == null ? void 0 : _a.name) != null ? _b : placeholderName(this.culture);
        if ((_c = batch[0]) == null ? void 0 : _c.gloss) this.setTranslated(batch[0].gloss);
      }
      this.setName(name);
    }));
    const buttons = new import_obsidian.Setting(left);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText("Rename").setCta().onClick(async () => {
      const name = this.value.trim();
      if (!name) {
        new import_obsidian.Notice("Name can't be empty.");
        return;
      }
      if (this.plugin.data.cultures.some((c) => c.id !== this.culture.id && c.name.toLowerCase() === name.toLowerCase())) {
        new import_obsidian.Notice("A culture with that name already exists.");
        return;
      }
      this.close();
      await this.onDone(name, this.translated.trim());
    }));
    const scroll = right.createDiv({ cls: "lf-rename-glossary-scroll" });
    const roots = this.culture.roots.slice().sort((a, b) => b.weight - a.weight || a.form.localeCompare(b.form));
    if (roots.length === 0) {
      scroll.createEl("p", { text: "No glossary words yet.", cls: "lf-hint" });
    } else {
      for (const r of roots) {
        const row = scroll.createDiv({ cls: "lf-rename-glossary-row" });
        row.createSpan({ text: r.form, cls: "lf-rename-glossary-form" });
        row.createSpan({ text: r.meaning, cls: "lf-rename-glossary-meaning" });
      }
    }
  }
  onClose() {
    this.nameInput = null;
    this.translatedInput = null;
    this.contentEl.empty();
  }
};
var NameClassesModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture) {
    super(app);
    this.newLabel = "";
    this.newLean = "soft";
    this.plugin = plugin;
    this.culture = culture;
    ensureCultureClasses(this.culture);
  }
  async save() {
    this.plugin.upsertCulture(this.culture);
    await this.plugin.persist();
    await this.plugin.writeCultureNote(this.culture);
  }
  render() {
    var _a;
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: `Name classes \u2014 ${this.culture.name}` });
    contentEl.createEl("p", {
      text: "Each class is an ending signature. Gender ships by default; add warriors, leaders, and the rest yourself.",
      cls: "lf-hint"
    });
    new import_obsidian.Setting(contentEl).setName("Gender marking").setDesc("Off hides feminine/masculine; neutral and custom classes remain.").addToggle((t) => t.setValue(this.culture.gendered !== false).onChange(async (v) => {
      this.culture.gendered = v;
      await this.save();
      this.render();
    }));
    new import_obsidian.Setting(contentEl).setName("Default generation").setDesc("How unmarked names are built. Classes can override.").addDropdown((d) => {
      var _a2;
      d.addOption("mixed", "Mixed (mostly meaning)");
      d.addOption("meaning", "Always meaning");
      d.addOption("sound", "Always sound");
      d.setValue((_a2 = this.culture.defaultGeneration) != null ? _a2 : "mixed").onChange(async (v) => {
        this.culture.defaultGeneration = v;
        await this.save();
      });
    });
    addTraditionSetting(contentEl, this.culture.traditionId, (id) => {
      if (id) this.culture.traditionId = id;
      else delete this.culture.traditionId;
      void this.save().then(() => this.render());
    });
    for (const cls of (_a = this.culture.classes) != null ? _a : []) {
      if (this.culture.gendered === false && cls.kind === "gender" && (cls.id === "feminine" || cls.id === "masculine")) {
        continue;
      }
      const box = contentEl.createDiv({ cls: "lf-class-card" });
      box.createEl("h3", { text: `${cls.label} (${cls.kind})` });
      const ends = resolveClassEndings(this.culture, cls).join(", ");
      box.createEl("p", { text: `Endings: ${ends}`, cls: "lf-hint" });
      const samples = classSpecimens(this.culture, cls.id, 2);
      if (samples.length) box.createEl("p", { text: `Samples: ${samples.join(", ")}`, cls: "lf-hint" });
      new import_obsidian.Setting(box).setName("Ending source").addDropdown((d) => {
        d.addOption("generate", "Generated");
        d.addOption("inherit", "Inherit from\u2026");
        d.addOption("manual", "Manual");
        d.setValue(cls.endingSource).onChange(async (v) => {
          var _a2;
          editClass(this.culture, cls.id, { endingSource: v });
          if (v === "generate" && !((_a2 = cls.endings) == null ? void 0 : _a2.length)) {
            regenerateClassEndings(this.culture, cls.id, cls.id === "masculine" ? "hard" : "soft");
          }
          await this.save();
          this.render();
        });
      });
      if (cls.endingSource === "inherit") {
        new import_obsidian.Setting(box).setName("Inherit from").addDropdown((d) => {
          var _a2, _b;
          d.addOption("", "\u2014");
          for (const other of (_a2 = this.culture.classes) != null ? _a2 : []) {
            if (other.id !== cls.id) d.addOption(other.id, other.label);
          }
          d.setValue((_b = cls.inheritFrom) != null ? _b : "").onChange(async (v) => {
            editClass(this.culture, cls.id, { inheritFrom: v || void 0 });
            await this.save();
            this.render();
          });
        });
      }
      if (cls.endingSource === "manual") {
        new import_obsidian.Setting(box).setName("Endings").setDesc("Comma-separated, with leading hyphens (e.g. -lia, -mira).").addText((t) => {
          var _a2;
          return t.setValue(((_a2 = cls.endings) != null ? _a2 : []).join(", ")).onChange(async (v) => {
            const endings = v.split(",").map((s) => s.trim()).filter(Boolean).map((e) => e.startsWith("-") ? e : `-${e}`);
            editClass(this.culture, cls.id, { endings });
            await this.save();
          });
        });
      }
      new import_obsidian.Setting(box).setName("Generation").setDesc("Meaning-bearing names let root policy steer concepts.").addDropdown((d) => {
        var _a2;
        d.addOption("", "Inherit culture default");
        d.addOption("sound", "Sound");
        d.addOption("meaning", "Meaning");
        d.addOption("mixed", "Mixed");
        d.setValue((_a2 = cls.generation) != null ? _a2 : "").onChange(async (v) => {
          editClass(this.culture, cls.id, {
            generation: v || void 0
          });
          await this.save();
        });
      });
      new import_obsidian.Setting(box).setName("Root policy mode").addDropdown((d) => {
        var _a2, _b;
        d.addOption("", "None");
        d.addOption("favour", "Favour");
        d.addOption("lock", "Lock");
        d.setValue((_b = (_a2 = cls.rootPolicy) == null ? void 0 : _a2.mode) != null ? _b : "").onChange(async (v) => {
          var _a3, _b2, _c;
          if (!v) {
            editClass(this.culture, cls.id, { rootPolicy: void 0 });
          } else {
            editClass(this.culture, cls.id, {
              rootPolicy: {
                mode: v,
                include: ((_b2 = (_a3 = cls.rootPolicy) == null ? void 0 : _a3.include) == null ? void 0 : _b2.length) ? cls.rootPolicy.include : ["virtue"],
                exclude: (_c = cls.rootPolicy) == null ? void 0 : _c.exclude
              }
            });
          }
          await this.save();
          this.render();
        });
      });
      if (cls.rootPolicy) {
        new import_obsidian.Setting(box).setName("Include").setDesc("Packs, tags, or concepts \u2014 comma-separated.").addText((t) => t.setValue(cls.rootPolicy.include.join(", ")).onChange(async (v) => {
          const include = v.split(",").map((s) => s.trim()).filter(Boolean);
          editClass(this.culture, cls.id, {
            rootPolicy: { ...cls.rootPolicy, include: include.length ? include : ["virtue"] }
          });
          await this.save();
        }));
        new import_obsidian.Setting(box).setName("Exclude").addText((t) => {
          var _a2;
          return t.setValue(((_a2 = cls.rootPolicy.exclude) != null ? _a2 : []).join(", ")).onChange(async (v) => {
            const exclude = v.split(",").map((s) => s.trim()).filter(Boolean);
            editClass(this.culture, cls.id, {
              rootPolicy: { ...cls.rootPolicy, exclude: exclude.length ? exclude : void 0 }
            });
            await this.save();
          });
        });
      }
      const row = new import_obsidian.Setting(box);
      row.addButton((b) => b.setButtonText("Reroll endings").onClick(async () => {
        const lean = cls.id === "masculine" ? "hard" : cls.id === "feminine" ? "soft" : "soft";
        regenerateClassEndings(this.culture, cls.id, lean);
        await this.save();
        this.render();
      }));
      if (cls.kind === "class" || cls.kind === "gender" && cls.id !== "neutral") {
        if (cls.kind === "class") {
          row.addButton((b) => b.setButtonText("Remove").setDestructive().onClick(async () => {
            removeClass(this.culture, cls.id);
            await this.save();
            this.render();
          }));
        }
      }
    }
    contentEl.createEl("h3", { text: "Add a class" });
    new import_obsidian.Setting(contentEl).setName("Label").addText((t) => t.setPlaceholder("warriors").onChange((v) => this.newLabel = v));
    new import_obsidian.Setting(contentEl).setName("Lean").addDropdown((d) => {
      for (const lean of ["soft", "hard", "long", "short", "exotic"]) {
        d.addOption(lean, lean[0].toUpperCase() + lean.slice(1));
      }
      d.setValue(this.newLean).onChange((v) => this.newLean = v);
    });
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("Add class").setCta().onClick(async () => {
      if (!this.newLabel.trim()) {
        new import_obsidian.Notice("Give the class a name.");
        return;
      }
      addClass(this.culture, this.newLabel.trim(), this.newLean);
      this.newLabel = "";
      await this.save();
      this.render();
    })).addButton((b) => b.setButtonText("Close").onClick(() => this.close()));
  }
  onOpen() {
    this.render();
  }
  onClose() {
    this.contentEl.empty();
  }
};
var ImportNamesModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture) {
    super(app);
    this.pasted = "";
    this.plugin = plugin;
    this.culture = culture;
  }
  renderPreview(host) {
    host.empty();
    const { candidates, rejected } = parseImportInput(this.pasted);
    if (!this.pasted.trim()) {
      host.createEl("p", { text: "Nothing pasted yet.", cls: "lf-hint" });
      return;
    }
    host.createEl("p", {
      text: `Will import ${candidates.length} name${candidates.length === 1 ? "" : "s"}` + (rejected.length ? `; skip ${rejected.length} non-romanised` : "") + ".",
      cls: "lf-hint"
    });
    if (candidates.length) {
      host.createEl("p", { text: candidates.join(", "), cls: "lf-glossary-items" });
    }
    if (rejected.length) {
      host.createEl("p", {
        text: `Skipped (need Latin letters): ${rejected.join(", ")}`,
        cls: "lf-hint"
      });
    }
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: `Import into ${this.culture.name}` });
    contentEl.createEl("p", {
      text: "Paste romanised names (or prose containing them). Their sounds bend this language; the names themselves are reserved. Non-Latin script is skipped.",
      cls: "lf-hint"
    });
    new import_obsidian.Setting(contentEl).setName("Names or text").setDesc("Comma- or line-separated, or a short paragraph of romanised words.").addTextArea((t) => {
      t.setPlaceholder("Kaelith, Veyra, Kaeloth\n\u2014 or \u2014\nThe sisters were called Elowen and Maeriel.");
      t.inputEl.rows = 5;
      t.onChange((v) => {
        this.pasted = v;
        this.renderPreview(preview);
      });
    });
    const preview = contentEl.createDiv({ cls: "lf-import-preview" });
    this.renderPreview(preview);
    const buttons = new import_obsidian.Setting(contentEl);
    buttons.addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
    buttons.addButton((b) => b.setButtonText("Bend the sounds").setCta().onClick(async () => {
      const previewParse = parseImportInput(this.pasted);
      if (previewParse.candidates.length === 0) {
        new import_obsidian.Notice(previewParse.rejected.length ? "Only non-romanised text found \u2014 use Latin letters (or romaji)." : "Paste at least one romanised name.");
        return;
      }
      const result = importNames(this.culture, this.pasted);
      this.plugin.upsertCulture(this.culture);
      await this.plugin.persist();
      await this.plugin.writeCultureNote(this.culture);
      this.close();
      const skip = result.rejected.length ? ` (skipped ${result.rejected.length})` : "";
      new import_obsidian.Notice(
        `Imported ${result.accepted.length} into ${this.culture.name}` + (result.segmented ? ` \u2014 ${result.segmented} shaped the phonology` : "") + skip + "."
      );
      await this.plugin.openCulturePage(this.culture);
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var AgeCultureModal = class extends import_obsidian.Modal {
  constructor(app, plugin, culture) {
    super(app);
    this.driftLevel = "sister";
    this.spellingMode = "phonetic";
    this.snapshot = null;
    /** The settings the preview was made with, so that keeping it keeps what was shown. */
    this.previewed = null;
    this.rate = "normal";
    this.stageName = "";
    this.plugin = plugin;
    this.culture = culture;
    this.packId = suggestDriftPack(culture);
    this.from = defaultStartYear(culture, plugin.data.world);
  }
  amount() {
    var _a;
    return driftFor(this.culture, { from: (_a = parseYear(this.from)) != null ? _a : void 0, rate: this.rate, drift: this.driftLevel });
  }
  /** Save what the preview shows as a later stage of this language. */
  saveStage() {
    var _a;
    if (!this.previewed) return;
    const { world, cultures } = this.plugin.data;
    const { from } = this.previewed;
    const problem = (_a = from !== void 0 ? checkDates({ from }, world, [this.culture]) : null) != null ? _a : checkStage(this.culture, from, this.plugin.childrenOf(this.culture));
    if (problem) {
      new import_obsidian.Notice(problem);
      return;
    }
    const taken = cultures.map((c) => c.name);
    const name = this.stageName.trim() || suggestStageName(this.culture, world, taken, from);
    if (taken.some((n) => n.toLowerCase() === name.toLowerCase())) {
      new import_obsidian.Notice("A culture with that name already exists.");
      return;
    }
    const stage = deriveInTime(this.culture, { ...this.previewed, name, relation: "stage" });
    this.close();
    new CultureCardModal(this.app, this.plugin, stage, true).open();
  }
  render() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: `Age ${this.culture.name} in place` });
    contentEl.createEl("p", {
      text: "A single language, aged: archaic and worn-modern forms shown side by side. Previewing changes nothing. If you like the result you can keep it as a later stage of the language.",
      cls: "lf-hint"
    });
    const packHint = contentEl.createEl("p", { cls: "lf-hint" });
    const updatePackHint = () => {
      const pack = DRIFT_PACKS[this.packId];
      packHint.setText(pack ? `${pack.plainDescription} ${pack.why} ${forecastText(this.culture, [this.packId], this.amount())}` : "");
    };
    new import_obsidian.Setting(contentEl).setName("Sound-change pack").addDropdown((d) => {
      var _a;
      for (const id of descentPackIds()) d.addOption(id, (_a = DRIFT_PACK_LABELS[id]) != null ? _a : id);
      d.setValue(this.packId).onChange((v) => {
        this.packId = v;
        updatePackHint();
      });
    });
    updatePackHint();
    if (this.culture.period) {
      new import_obsidian.Setting(contentEl).setName("Aged to the year").setDesc(`${this.culture.name} begins in ${this.culture.period.from}. The years between set how far it wears.`).addText((tx) => tx.setValue(this.from).onChange((v) => {
        this.from = v;
        updatePackHint();
      }));
      new import_obsidian.Setting(contentEl).setName("Pace of change").addDropdown((d) => {
        for (const r of RATES) d.addOption(r.value, r.label);
        d.setValue(this.rate).onChange((v) => {
          this.rate = v;
          updatePackHint();
        });
      });
    } else {
      new import_obsidian.Setting(contentEl).setName("Drift").setDesc("How far the modern form has worn from the archaic one.").addDropdown((d) => {
        for (const lvl of DRIFT_LEVELS) d.addOption(lvl.value, lvl.label);
        d.setValue(this.driftLevel).onChange((v) => {
          this.driftLevel = v;
          updatePackHint();
        });
      });
    }
    new import_obsidian.Setting(contentEl).setName("Spelling").setDesc("Etymological keeps blended-compound spellings visible; phonetic respells everything to the worn sound.").addDropdown((d) => {
      d.addOption("phonetic", "Phonetic (respell to the worn sound)");
      d.addOption("etymological", "Etymological (keep compound roots visible)");
      d.setValue(this.spellingMode).onChange((v) => this.spellingMode = v);
    });
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("Preview").setCta().onClick(() => {
      const from = this.culture.period ? parseYear(this.from) : void 0;
      if (from === null) {
        new import_obsidian.Notice("Give the year as a whole number, such as 450 or -1200.");
        return;
      }
      const problem = from !== void 0 ? checkDates({ from }, this.plugin.data.world, [this.culture]) : null;
      if (problem) {
        new import_obsidian.Notice(problem);
        return;
      }
      this.previewed = { from, rate: this.rate, drift: this.driftLevel, packIds: [this.packId], spelling: this.spellingMode };
      this.snapshot = ageCulture(this.culture, this.packId, this.amount(), "personal", this.spellingMode);
      this.render();
    }));
    if (this.snapshot) {
      const cols = contentEl.createDiv({ cls: "lf-age-columns" });
      const renderColumn = (title, samples) => {
        const col = cols.createDiv({ cls: "lf-age-column" });
        col.createEl("h3", { text: title });
        const grid = col.createDiv({ cls: "lf-specimens" });
        for (const s of samples) {
          const chip = grid.createDiv({ cls: "lf-specimen" });
          chip.createDiv({ text: s.name, cls: "lf-specimen-name" });
          chip.createDiv({ text: s.pronunciation, cls: "lf-specimen-pron" });
        }
      };
      renderColumn("Archaic", this.snapshot.archaic.samples);
      renderColumn("Modern", this.snapshot.modern.samples);
      new import_obsidian.Setting(contentEl).setName("Name of the later stage").setDesc(`Optional. Keeping it adds a new language that ${this.culture.name} turned into.`).addText((tx) => tx.setValue(this.stageName).onChange((v) => this.stageName = v)).addButton((b) => b.setButtonText("Keep as a later stage").onClick(() => this.saveStage()));
    }
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("Close").onClick(() => this.close()));
  }
  onOpen() {
    this.render();
  }
  onClose() {
    this.contentEl.empty();
  }
};
var FamilyTreeModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.unsubscribe = null;
    this.plugin = plugin;
  }
  onOpen() {
    this.modalEl.addClass("lf-languages-modal");
    this.modalEl.addClass("lf-family-tree-modal");
    this.unsubscribe = this.plugin.onDataChanged(() => this.render());
    this.render();
  }
  onClose() {
    var _a;
    (_a = this.unsubscribe) == null ? void 0 : _a.call(this);
    this.unsubscribe = null;
    this.contentEl.empty();
  }
  render() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("languageforge-modal");
    const titleRow = contentEl.createDiv({ cls: "lf-modal-title-row" });
    titleRow.createEl("h2", { text: "Languages", cls: "lf-modal-title" });
    const addBtn = titleRow.createEl("button", {
      cls: "lf-modal-title-action",
      attr: { type: "button", title: "Create language", "aria-label": "Create language" }
    });
    (0, import_obsidian.setIcon)(addBtn, "plus");
    addBtn.onclick = () => {
      const create = new CreateLanguageModal(this.app, this.plugin);
      const prevOpen = create.onOpen.bind(create);
      create.onOpen = () => {
        prevOpen();
        create.containerEl.addClass("lf-stacked-modal-container");
      };
      create.open();
    };
    const panes = contentEl.createDiv({ cls: "lf-tab-panes is-tree" });
    if (this.plugin.data.cultures.length === 0) {
      panes.createEl("p", {
        text: "No languages yet. Use + to create one.",
        cls: "lf-hint"
      });
      return;
    }
    renderFamilyTreeView(panes, this.plugin.data.cultures, this.plugin.data.world, (cultureId) => {
      const culture = this.plugin.data.cultures.find((c) => c.id === cultureId);
      if (!culture) return;
      this.plugin.openGenerate({ cultureId: culture.id });
    });
  }
};
function hubSelectorsFor(culture) {
  var _a, _b;
  ensureCultureClasses(culture);
  const out = [];
  for (const cls of visibleClasses(culture)) {
    out.push({ id: `class:${cls.id}`, label: cls.label, sel: { kind: "class", classId: cls.id } });
  }
  out.push({ id: "cat:house", label: "houses", sel: { kind: "category", category: "house" } });
  const placeTypesMatter = ((_b = (_a = culture.parentIds) == null ? void 0 : _a.length) != null ? _b : 0) > 0 || !!culture.traditionId;
  if (placeTypesMatter) {
    out.push({ id: "cat:place", label: "places: settlements", sel: { kind: "category", category: "place", placeType: "settlement" } });
    out.push({ id: "cat:place:kingdom", label: "places: kingdoms", sel: { kind: "category", category: "place", placeType: "kingdom" } });
    out.push({ id: "cat:place:continent", label: "places: continents", sel: { kind: "category", category: "place", placeType: "continent" } });
    out.push({ id: "cat:place:feature", label: "places: rivers, peaks and other features", sel: { kind: "category", category: "place", placeType: "feature" } });
  } else {
    out.push({ id: "cat:place", label: "places", sel: { kind: "category", category: "place", placeType: "settlement" } });
  }
  out.push({ id: "cat:title", label: "titles", sel: { kind: "category", category: "title" } });
  return out;
}
function traditionGenderFor(culture, classId) {
  var _a;
  const cls = (_a = culture.classes) == null ? void 0 : _a.find((c) => c.id === classId);
  if (!cls || cls.kind !== "gender") return null;
  return cls.id === "masculine" || cls.id === "feminine" ? cls.id : "neutral";
}
function withMintPersist(plugin, culture, run) {
  const before = culture.roots.length;
  const result = run();
  if (culture.roots.length !== before) {
    plugin.upsertCulture(culture);
    void plugin.persist();
  }
  return result;
}
function hubPackOptions(cultures) {
  const out = [];
  for (const c of cultures) {
    for (const o of hubSelectorsFor(c)) {
      out.push({
        key: `${c.id}::${o.id}`,
        cultureId: c.id,
        selectorId: o.id,
        label: `${c.name} - ${o.label}`,
        sel: o.sel
      });
    }
  }
  return out;
}
function runHubBatch(plugin, culture, sel, count) {
  var _a;
  ensureCultureClasses(culture);
  const n = count != null ? count : plugin.data.settings.batchSize;
  const tradition = culture.traditionId ? NAMING_TRADITIONS[culture.traditionId] : void 0;
  if (sel.kind === "class") {
    const gender = tradition ? traditionGenderFor(culture, sel.classId) : null;
    if (tradition && gender) {
      return withMintPersist(plugin, culture, () => generateTraditionBatch(culture, tradition, "personal", n, gender));
    }
    return generateBatch(culture, "personal", n, void 0, sel.classId);
  }
  if (sel.category === "place") {
    const placeType = (_a = sel.placeType) != null ? _a : "settlement";
    const src = resolvePlaceSourceCulture(culture, plugin.data.cultures, placeType);
    if (tradition) {
      return withMintPersist(plugin, src, () => generateTraditionBatch(src, tradition, "place", n, "neutral", placeType));
    }
    return generateBatch(src, "place", n, void 0);
  }
  if (tradition && sel.category === "house") {
    return withMintPersist(plugin, culture, () => generateTraditionBatch(culture, tradition, "house", n));
  }
  return generateBatch(culture, sel.category, n, void 0);
}
function formatGeneratedLine(g) {
  var _a;
  const gloss = (_a = g.gloss) == null ? void 0 : _a.trim();
  if (gloss) return `${g.name} (${g.pronunciation}) (${gloss})`;
  return `${g.name} (${g.pronunciation})`;
}
var HUB_BATCH_COUNTS = [10, 15, 25, 50, 100];
var GenerateModal = class extends import_obsidian.Modal {
  constructor(app, plugin, opts) {
    var _a, _b, _c, _d;
    super(app);
    this.activeGen = null;
    this.packKey = "";
    this.batchCount = 25;
    this.batch = [];
    this.resultsEl = null;
    this.clearResultsSelection = () => {
    };
    this.plugin = plugin;
    const cultures = plugin.data.cultures;
    const pre = (opts == null ? void 0 : opts.cultureId) ? cultures.find((c) => c.id === opts.cultureId) : void 0;
    this.activeGen = resolveGenTab(
      pre ? (_a = pre.generation) != null ? _a : 0 : null,
      cultures,
      "newest"
    );
    const packs = this.packsForActiveGen();
    if (opts == null ? void 0 : opts.cultureId) {
      const want = opts.selectorId ? `${opts.cultureId}::${opts.selectorId}` : (_b = packs.find((p) => p.cultureId === opts.cultureId)) == null ? void 0 : _b.key;
      if (want && packs.some((p) => p.key === want)) this.packKey = want;
    }
    if (!this.packKey) this.packKey = (_d = (_c = packs[0]) == null ? void 0 : _c.key) != null ? _d : "";
  }
  culturesForActiveGen() {
    var _a;
    this.activeGen = resolveGenTab(this.activeGen, this.plugin.data.cultures, "newest");
    const group = culturesByGeneration(this.plugin.data.cultures).find((g) => g.gen === this.activeGen);
    return (_a = group == null ? void 0 : group.cultures) != null ? _a : [];
  }
  packsForActiveGen() {
    return hubPackOptions(this.culturesForActiveGen());
  }
  currentPack() {
    var _a;
    return (_a = this.packsForActiveGen().find((p) => p.key === this.packKey)) != null ? _a : hubPackOptions(this.plugin.data.cultures).find((p) => p.key === this.packKey);
  }
  currentCulture() {
    const pack = this.currentPack();
    if (!pack) return void 0;
    return this.plugin.data.cultures.find((c) => c.id === pack.cultureId);
  }
  registryCulture() {
    var _a;
    const pack = this.currentPack();
    const culture = this.currentCulture();
    if (!pack || !culture) return void 0;
    if (pack.sel.kind === "category" && pack.sel.category === "place") {
      return resolvePlaceSourceCulture(
        culture,
        this.plugin.data.cultures,
        (_a = pack.sel.placeType) != null ? _a : "settlement"
      );
    }
    return culture;
  }
  onOpen() {
    this.modalEl.addClass("lf-generate-modal");
    this.containerEl.addClass("lf-stacked-modal-container");
    this.render();
  }
  onClose() {
    this.contentEl.empty();
  }
  render() {
    var _a, _b;
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("languageforge-modal");
    contentEl.addClass("lf-generate-body");
    if (this.plugin.data.cultures.length === 0) {
      contentEl.createEl("p", { text: "No languages yet.", cls: "lf-hint" });
      return;
    }
    this.activeGen = resolveGenTab(this.activeGen, this.plugin.data.cultures, "newest");
    const genGroups = culturesByGeneration(this.plugin.data.cultures);
    const packs = this.packsForActiveGen();
    if (!packs.some((p) => p.key === this.packKey)) this.packKey = (_b = (_a = packs[0]) == null ? void 0 : _a.key) != null ? _b : "";
    const options = contentEl.createDiv({ cls: "lf-generate-options" });
    const packRow = options.createDiv({ cls: "lf-generate-pack-row" });
    const genSelect = packRow.createEl("select", {
      cls: "dropdown lf-generate-gen-select",
      attr: { "aria-label": "Generation" }
    });
    for (const g of genGroups) {
      const opt = genSelect.createEl("option", { text: `Gen ${g.gen}`, value: String(g.gen) });
      if (g.gen === this.activeGen) opt.selected = true;
    }
    genSelect.onchange = () => {
      var _a2, _b2;
      this.activeGen = Number(genSelect.value);
      this.packKey = (_b2 = (_a2 = this.packsForActiveGen()[0]) == null ? void 0 : _a2.key) != null ? _b2 : "";
      this.batch = [];
      this.render();
    };
    const select = packRow.createEl("select", { cls: "dropdown lf-generate-pack-select" });
    if (packs.length === 0) {
      select.createEl("option", { text: "No languages in this generation", value: "" });
      select.disabled = true;
    } else {
      for (const p of packs) {
        const opt = select.createEl("option", { text: p.label, value: p.key });
        if (p.key === this.packKey) opt.selected = true;
      }
      select.onchange = () => {
        this.packKey = select.value;
        this.batch = [];
        this.renderResults(this.batch, "Generate names to see them here.");
      };
    }
    const infoBtn = packRow.createEl("button", {
      cls: "lf-generate-info-button",
      attr: {
        type: "button",
        title: "Language info",
        "aria-label": "Language info"
      }
    });
    (0, import_obsidian.setIcon)(infoBtn, "info");
    infoBtn.disabled = !this.currentCulture();
    infoBtn.onclick = () => {
      const culture = this.currentCulture();
      if (!culture) return;
      new CultureCardModal(this.app, this.plugin, culture, false, {
        hostModal: this
      }).open();
    };
    const quantity = options.createDiv({ cls: "lf-toggle-panel lf-quantity-toggle" });
    for (const n of HUB_BATCH_COUNTS) {
      const btn = quantity.createEl("button", {
        text: String(n),
        cls: "lf-toggle-button" + (n === this.batchCount ? " is-active" : ""),
        attr: { type: "button", "aria-pressed": n === this.batchCount ? "true" : "false" }
      });
      btn.onclick = () => {
        this.batchCount = n;
        quantity.querySelectorAll(".lf-toggle-button").forEach((el) => {
          const b = el;
          const active = b.textContent === String(n);
          b.toggleClass("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      };
    }
    const genBtn = options.createEl("button", {
      text: "Generate",
      cls: "lf-generate-button",
      attr: { type: "button" }
    });
    genBtn.disabled = packs.length === 0;
    genBtn.onclick = () => this.runGenerate();
    this.resultsEl = contentEl.createDiv({ cls: "lf-generate-results" });
    this.renderResults(
      this.batch,
      this.batch.length === 0 ? "Generate names to see them here." : void 0
    );
  }
  runGenerate() {
    const pack = this.currentPack();
    const culture = this.currentCulture();
    if (!pack || !culture) {
      new import_obsidian.Notice("Select a culture and pack first.");
      return;
    }
    this.batch = runHubBatch(this.plugin, culture, pack.sel, this.batchCount);
    this.renderResults(
      this.batch,
      this.batch.length === 0 ? "Nothing passed the gates \u2014 try another pack." : void 0
    );
  }
  renderResults(names, placeholderMessage) {
    if (!this.resultsEl) return;
    this.resultsEl.empty();
    const list = this.resultsEl.createEl("ul", { cls: "lf-results-list" });
    const actions = this.resultsEl.createDiv({ cls: "lf-results-actions" });
    const buttons = actions.createDiv({ cls: "lf-results-buttons" });
    const insertBtn = buttons.createEl("button", {
      text: "Insert",
      cls: "lf-text-button",
      attr: { type: "button", title: "Insert selected name" }
    });
    const checklistBtn = buttons.createEl("button", {
      text: "Checklist",
      cls: "lf-text-button",
      attr: { type: "button", title: "Insert checklist" }
    });
    const listBtn = buttons.createEl("button", {
      text: "List",
      cls: "lf-text-button",
      attr: { type: "button", title: "Insert bullet list" }
    });
    const selectedNames = () => {
      const out = [];
      list.querySelectorAll("li.is-selected").forEach((el) => {
        const i = Number(el.dataset.index);
        if (Number.isFinite(i) && names[i]) out.push(names[i]);
      });
      return out;
    };
    const updateButtons = () => {
      const selected = selectedNames();
      insertBtn.disabled = selected.length !== 1;
      checklistBtn.disabled = selected.length === 0;
      listBtn.disabled = selected.length === 0;
    };
    this.clearResultsSelection = () => {
      list.querySelectorAll("li.is-selected").forEach((el) => el.removeClass("is-selected"));
      updateButtons();
    };
    if (placeholderMessage) {
      list.createEl("li", { text: placeholderMessage, cls: "lf-results-placeholder" });
    } else {
      names.forEach((g, i) => {
        const item = list.createEl("li", { text: formatGeneratedLine(g) });
        item.dataset.index = String(i);
        item.onclick = () => {
          item.toggleClass("is-selected", !item.hasClass("is-selected"));
          updateButtons();
        };
      });
    }
    insertBtn.onclick = async () => {
      var _a, _b, _c;
      const [g] = selectedNames();
      if (!g) return;
      const editor = (_c = (_a = this.app.workspace.activeEditor) == null ? void 0 : _a.editor) != null ? _c : (_b = this.app.workspace.getActiveViewOfType(import_obsidian.MarkdownView)) == null ? void 0 : _b.editor;
      if (!editor) {
        new import_obsidian.Notice("Open a note to insert into.");
        return;
      }
      editor.replaceSelection(g.name);
      editor.focus();
      await this.reserveNames([g]);
      this.close();
    };
    checklistBtn.onclick = async () => {
      const selected = selectedNames();
      if (selected.length === 0) return;
      if (!this.insertNamesAsList(selected.map((g) => g.name), "checklist")) return;
      await this.reserveNames(selected);
      this.clearResultsSelection();
    };
    listBtn.onclick = async () => {
      const selected = selectedNames();
      if (selected.length === 0) return;
      if (!this.insertNamesAsList(selected.map((g) => g.name), "bullet")) return;
      await this.reserveNames(selected);
      this.clearResultsSelection();
    };
    updateButtons();
  }
  async reserveNames(names) {
    const target = this.registryCulture();
    if (!target) return;
    let changed = false;
    for (const g of names) {
      const key = g.name.toLowerCase();
      if (!target.registry.includes(key)) {
        target.registry.push(key);
        changed = true;
      }
    }
    if (changed) await this.plugin.persist();
  }
  insertNamesAsList(names, listType) {
    var _a, _b, _c, _d, _e;
    if (names.length === 0) return false;
    const editor = (_c = (_a = this.app.workspace.activeEditor) == null ? void 0 : _a.editor) != null ? _c : (_b = this.app.workspace.getActiveViewOfType(import_obsidian.MarkdownView)) == null ? void 0 : _b.editor;
    if (!editor) {
      new import_obsidian.Notice("Open a note to insert into.");
      return false;
    }
    const marker = listType === "checklist" ? "- [ ] " : "- ";
    const emptyMarkerPattern = listType === "checklist" ? /^(\s*)[-*+]\s\[ \]\s$/ : /^(\s*)[-*+]\s$/;
    const cursor = editor.getCursor();
    const lineText = editor.getLine(cursor.line);
    let from = cursor;
    let insertion;
    if (/^\s*$/.test(lineText)) {
      insertion = names.map((name) => `${marker}${name}`).join("\n");
    } else if (cursor.ch === lineText.length && emptyMarkerPattern.test(lineText)) {
      const indent = (_e = (_d = lineText.match(emptyMarkerPattern)) == null ? void 0 : _d[1]) != null ? _e : "";
      const [first, ...rest] = names;
      insertion = first + rest.map((name) => `
${indent}${marker}${name}`).join("");
    } else {
      from = { line: cursor.line, ch: lineText.length };
      insertion = "\n" + names.map((name) => `${marker}${name}`).join("\n");
    }
    editor.replaceRange(insertion, from);
    editor.focus();
    return true;
  }
};
var PickCultureModal = class extends import_obsidian.Modal {
  constructor(app, plugin, onPick, buttonText = "Save card", cultures = plugin.data.cultures) {
    super(app);
    this.cultures = cultures;
    this.plugin = plugin;
    this.onPick = onPick;
    this.buttonText = buttonText;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("languageforge-modal");
    contentEl.createEl("h2", { text: "Which culture?" });
    for (const c of this.cultures) {
      new import_obsidian.Setting(contentEl).setName(c.name).setDesc(c.summary).addButton((b) => b.setButtonText(this.buttonText).onClick(() => {
        this.close();
        void this.onPick(c);
      }));
    }
  }
  onClose() {
    this.contentEl.empty();
  }
};
var LanguageForgeSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  getSettingDefinitions() {
    return [
      {
        name: "Folder for language pages",
        desc: "Language notes are saved as LanguageForge/Name.md under this folder (default LanguageForge).",
        control: {
          type: "text",
          key: "folder",
          defaultValue: DEFAULT_SETTINGS.folder
        }
      },
      {
        name: "Names per batch",
        control: {
          type: "slider",
          key: "batchSize",
          min: 6,
          max: 24,
          step: 2,
          defaultValue: DEFAULT_SETTINGS.batchSize
        }
      },
      {
        name: "Show pronunciation hints",
        desc: "Say-it-like respellings under every name.",
        control: {
          type: "toggle",
          key: "showPronunciation",
          defaultValue: DEFAULT_SETTINGS.showPronunciation
        }
      },
      {
        name: "Insert format",
        desc: "How names are written into your note.",
        control: {
          type: "dropdown",
          key: "insertFormat",
          defaultValue: DEFAULT_SETTINGS.insertFormat,
          options: {
            list: "Bulleted list with details",
            inline: "Names only, comma-separated"
          }
        }
      },
      {
        name: "Current year",
        desc: "The present day in your world. Living languages are spoken up to this year.",
        control: { type: "text", key: "worldNow", defaultValue: String(defaultWorld().now), validate: (v) => this.worldProblem("worldNow", v) }
      },
      {
        name: "Named ages",
        desc: "Each age and the year it starts, separated by commas. Years before zero are negative.",
        control: { type: "text", key: "worldAges", defaultValue: formatAges(defaultWorld().ages), validate: (v) => this.worldProblem("worldAges", v) }
      }
    ];
  }
  /** What is wrong with a typed current year or list of ages; shown under the setting. */
  worldProblem(key, value) {
    var _a;
    if (key === "worldAges") return parseAges(value) ? void 0 : AGES_HELP;
    const now = parseYear(value);
    if (now === null) return "Give the year as a whole number.";
    return (_a = checkWorld({ now, ages: this.plugin.data.world.ages }, this.plugin.data.cultures)) != null ? _a : void 0;
  }
  getControlValue(key) {
    if (key === "worldNow") return String(this.plugin.data.world.now);
    if (key === "worldAges") return formatAges(this.plugin.data.world.ages);
    return this.plugin.data.settings[key];
  }
  async setControlValue(key, value) {
    var _a, _b;
    const settings = this.plugin.data.settings;
    if ((key === "worldNow" || key === "worldAges") && typeof value === "string") {
      if (this.worldProblem(key, value)) return;
      const { now, ages } = this.plugin.data.world;
      await this.plugin.setWorld({
        now: key === "worldNow" ? (_a = parseYear(value)) != null ? _a : now : now,
        ages: key === "worldAges" ? (_b = parseAges(value)) != null ? _b : ages : ages
      });
      return;
    }
    if (key === "folder") {
      settings.folder = typeof value === "string" && value.trim() || DEFAULT_SETTINGS.folder;
    } else if (key === "batchSize" && typeof value === "number") {
      settings.batchSize = value;
    } else if (key === "showPronunciation" && typeof value === "boolean") {
      settings.showPronunciation = value;
    } else if (key === "insertFormat" && (value === "list" || value === "inline")) {
      settings.insertFormat = value;
    } else {
      return;
    }
    await this.plugin.persist();
  }
};
