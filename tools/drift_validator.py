#!/usr/bin/env python3
"""
drift_validator.py — validate the drift-pack library and demo its output.

Parallels pack_validator.py. Checks every pack in drift-packs.json against the
rules the engine relies on, then APPLIES each pack to sample words so a human can
eyeball that the drift is plausible and still readable.

Checks
  S1  Schema: pack has effectFamily, direction, appliesTo, plainDescription, why
      and ordered waves[]; each wave has stage, plainDescription and rules[];
      each rule has from/to/when/gloss.
  S2  Waves: a descent pack has exactly early, middle, late in that order; a
      loanword pack has a single early wave.
  F1  Family/direction consistency: effectFamily is known; direction matches it
      (softening/compression -> erosion; vowel-shift/hardening/reshaping -> shift).
  A1  appliesTo is descent|loanword; reshaping must be loanword; a descent pack
      must not be reshaping.
  W1  'when' is in the controlled vocabulary.
  P1  Patterns: from/before/after use only letters, known class symbols and (in
      contexts) 'C+'; a class or digit in 'to' has something in 'from' to draw on,
      and maps between classes that line up (T, D, F, Z).
  N1  No no-op or empty 'from' (from == to, or from == "").
  D2  No duplicate rule (same from+to+when+before+after) within a pack.
  I1  No inverse pair within a wave (rule X>Y and later Y>X, a cancel bug).
      Across waves a reversal is allowed: that is how a cycle refills itself.
  G1  26-letter constraint on OUTPUT letters: a-z only. An apostrophe is permitted
      in 'from' (to strip it) but never in 'to'.
  E1  Ease heuristic (erosion packs only): 'to' with more sounds than 'from' warns.
  K1  Digraph awareness: a consonant pair in 'to' outside the known digraphs and
      the doubled letters warns (decorative digraphs violate the 26-letter spirit).
  O1  Feeding order (info): reports where a rule consumes an earlier rule's output
      in the same wave.

FAIL blocks the build; WARN/INFO are advisory. Exit 1 if any FAIL.
Usage: python3 drift_validator.py drift-packs.json
"""

import json
import re
import sys
from collections import Counter

VOWELS = "aeiou"

EROSION_FAMILIES = {"softening", "compression"}
SHIFT_FAMILIES = {"vowel-shift", "hardening", "reshaping"}
ALL_FAMILIES = EROSION_FAMILIES | SHIFT_FAMILIES

WHEN_VOCAB = {
    "always", "intervocalic", "initial", "final",
    "after_vowel", "before_vowel", "after_consonant", "before_consonant",
    "unstressed",
}

KNOWN_DIGRAPHS = {"dh", "gh", "th", "sh", "ch", "ph", "wh", "kh"}
STAGES = ["early", "middle", "late"]

# Mirrors SOUND_CLASSES in src/engine.ts. T, D, F and Z line up by position.
CLASSES = {
    "V": ["a", "e", "i", "o", "u"],
    "T": ["p", "t", "k", "c"], "D": ["b", "d", "g", "g"],
    "F": ["f", "th", "h", "h"], "Z": ["v", "dh", "gh", "gh"],
    "N": ["m", "n"], "R": ["l", "r"],
}
ALIGNED = {"T", "D", "F", "Z"}


# ----------------------------------------------------------------- rule applier
# Mirrors the rule language in src/engine.ts. Change both together.
def sounds_of(s):
    return re.findall(r"[tdgkpscw]h|qu|C\+|.", s)


def is_vowel(s):
    return s is not None and s in CLASSES["V"]


def is_consonant(s):
    return s is not None and s not in CLASSES["V"] and s != "y"


def _at(seq, i):
    return seq[i] if 0 <= i < len(seq) else None


def _matches(token, sound):
    if sound is None:
        return False
    if token in ("C", "C+"):
        return is_consonant(sound)
    if token in CLASSES:
        return sound in CLASSES[token]
    return token == sound


def _context(pattern, seq, at, step):
    tokens = sounds_of(pattern)
    if step < 0:
        tokens.reverse()
    i = at
    for tok in tokens:
        if not _matches(tok, _at(seq, i)):
            return False
        i += step
        if tok == "C+":
            while is_consonant(_at(seq, i)):
                i += step
    return True


def _rewrite(to, frm, matched):
    classes = [(t, s) for t, s in zip(frm, matched) if t == "C" or t in CLASSES]
    out, nth = [], 0
    for tok in sounds_of(to):
        if tok.isdigit():
            out.append(matched[int(tok) - 1])
        elif tok == "C" or tok in CLASSES:
            src, s = classes[nth]
            nth += 1
            out.append(s if tok == src else CLASSES[tok][CLASSES[src].index(s)])
        else:
            out.append(tok)
    return out


def _unstressed(seq, dash):
    """Initial stress, whole words and endings: enough for the demo."""
    group, in_vowel, groups = -1, False, []
    for i, s in enumerate(seq):
        v = is_vowel(s) or (s == "y" and i > 0)
        if v and not in_vowel:
            group += 1
        in_vowel = v
        groups.append(max(0, group))
    return [dash or g > 0 for g in groups]


def _apply_rule(word, r, dash=False):
    """Apply one rule left to right to a lowercased core word."""
    seq, frm, when = sounds_of(word), sounds_of(r["from"]), r["when"]
    weak = _unstressed(seq, dash)
    out, i = [], 0

    def eligible(i):
        nxt = i + len(frm)
        left, right = _at(out, len(out) - 1), _at(seq, nxt)
        if r.get("before") and not _context(r["before"], seq, nxt, 1):
            return False
        if r.get("after") and not _context(r["after"], out, len(out) - 1, -1):
            return False
        return {
            "always": True,
            "intervocalic": is_vowel(left) and is_vowel(right),
            "initial": not dash and i == 0,
            "final": nxt == len(seq),
            "after_vowel": is_vowel(left), "before_vowel": is_vowel(right),
            "after_consonant": is_consonant(left), "before_consonant": is_consonant(right),
            "unstressed": weak[i],
        }[when]

    while i < len(seq):
        if all(_matches(t, _at(seq, i + k)) for k, t in enumerate(frm)) and eligible(i):
            out += _rewrite(r["to"], frm, seq[i:i + len(frm)])
            i += len(frm)
        else:
            out.append(seq[i])
            i += 1
    return "".join(out)


def _repair(w):
    """Phonotactic repair after a rule. Mirrors repairWord in src/engine.ts."""
    w = re.sub(r"([bcdfghjklmnpqrstvwxz])\1{2,}", r"\1\1", w)
    w = re.sub(r"([cdgkpst])hh+", r"\1h", w)
    w = re.sub(r"hh+", "h", w)
    w = w.replace("fh", "f")
    w = re.sub(rf"[{VOWELS}]{{3,}}", lambda m: m.group(0)[:2], w)
    w = re.sub(r"((?:[tdgkpscw]h|[^aeiouy]){2})((?:[tdgkpscw]h|[^aeiouy]){2,})", r"\1e\2", w)
    w = re.sub(r"([^aeiouylr])([lr])$", r"\1e\2", w)
    w = re.sub(r"([^aeiouylrmn])([mn])$", r"\1e\2", w)
    w = re.sub(r"([^aeiouylrmnv])(v|dh|gh)$", r"\1e\2", w)
    w = re.sub(r"lr$", "ler", w)
    return w


def apply_rules(rules, word):
    """Apply rules in order, preserving a leading capital and a leading '-' the
    way the engine's evolveWord does. Mirrors its minimal-word limit too."""
    dash = word.startswith("-")
    core = word[1:] if dash else word
    w = core.lower()
    for r in rules:
        nxt = _apply_rule(w, r, dash)
        if nxt == w or not nxt or (re.search(r"[aeiouy]", w) and not re.search(r"[aeiouy]", nxt)):
            continue
        nxt = _repair(nxt)
        if not dash and len(nxt) < min(3, len(w)):
            continue
        w = nxt
    if core[:1].isupper():
        w = w[0].upper() + w[1:]
    return ("-" + w) if dash else w


# ----------------------------------------------------------------- checks
def is_consonant_digraph(s):
    return len(s) == 2 and s.isalpha() and s.islower() and all(c not in VOWELS for c in s)


def check_patterns(i, r):
    """P1: every symbol is known, and 'to' only asks for what 'from' supplies."""
    out = []
    known = set(CLASSES) | {"C"}
    for field in ("from", "before", "after"):
        for tok in sounds_of(r.get(field) or ""):
            ok = tok in known or re.fullmatch(r"[a-z]+|'", tok) or (tok == "C+" and field != "from")
            if not ok:
                out.append(("FAIL", "P1", f"rule {i}: unknown symbol '{tok}' in '{field}'"))
    frm = sounds_of(r.get("from", ""))
    classes = [t for t in frm if t in known]
    nth = 0
    for tok in sounds_of(r.get("to", "")):
        if tok.isdigit():
            if not 1 <= int(tok) <= len(frm):
                out.append(("FAIL", "P1", f"rule {i}: 'to' copies sound {tok}, but 'from' has {len(frm)}"))
        elif tok.isupper():
            src = classes[nth] if nth < len(classes) else None
            nth += 1
            if tok not in known or not (tok == src or (tok in ALIGNED and src in ALIGNED)):
                out.append(("FAIL", "P1", f"rule {i}: class '{tok}' in 'to' cannot be drawn from '{src}'"))
    return out


def check_pack(pid, pack):
    findings = []  # (severity, code, msg)

    for field in ("effectFamily", "direction", "appliesTo", "plainDescription", "why", "waves"):
        if field not in pack:
            findings.append(("FAIL", "S1", f"missing field '{field}'"))
    waves = pack.get("waves", [])
    want = STAGES if pack.get("appliesTo") == "descent" else STAGES[:1]
    if [w.get("stage") for w in waves] != want:
        findings.append(("FAIL", "S2", f"waves must be {want}, in order"))
    for w in waves:
        if not w.get("rules") or not w.get("plainDescription"):
            findings.append(("FAIL", "S1", f"wave '{w.get('stage')}' needs rules[] and a plainDescription"))
    rules = [r for w in waves for r in w.get("rules", [])]
    wave_of = [k for k, w in enumerate(waves) for _ in w.get("rules", [])]

    fam = pack.get("effectFamily")
    direction = pack.get("direction")
    applies = pack.get("appliesTo")

    if fam not in ALL_FAMILIES:
        findings.append(("FAIL", "F1", f"unknown effectFamily '{fam}'"))
    else:
        expected = "erosion" if fam in EROSION_FAMILIES else "shift"
        if direction != expected:
            findings.append(("FAIL", "F1", f"family '{fam}' must be direction '{expected}', not '{direction}'"))

    if applies not in ("descent", "loanword"):
        findings.append(("FAIL", "A1", f"appliesTo must be descent|loanword (got '{applies}')"))
    if fam == "reshaping" and applies != "loanword":
        findings.append(("FAIL", "A1", "reshaping packs must applyTo 'loanword'"))
    if fam and fam != "reshaping" and applies == "loanword":
        findings.append(("WARN", "A1", f"'{fam}' pack marked loanword — usually descent"))

    seen = Counter()
    outputs_so_far = []
    for i, r in enumerate(rules):
        for field in ("from", "to", "when", "gloss"):
            if field not in r:
                findings.append(("FAIL", "S1", f"rule {i}: missing '{field}'"))
        frm, to, when = r.get("from", ""), r.get("to", ""), r.get("when", "")

        if when not in WHEN_VOCAB:
            findings.append(("FAIL", "W1", f"rule {i} '{frm}>{to}': unknown when '{when}'"))
        if frm == "":
            findings.append(("FAIL", "N1", f"rule {i}: empty 'from'"))
        elif frm == to:
            findings.append(("FAIL", "N1", f"rule {i} '{frm}': from equals to (no-op)"))

        findings += check_patterns(i, r)

        key = (frm, to, when, r.get("before"), r.get("after"))
        seen[key] += 1
        if seen[key] == 2:
            findings.append(("FAIL", "D2", f"duplicate rule '{frm}>{to}' [{when}]"))

        if not re.fullmatch(r"[a-z0-9A-Z]*", to):
            findings.append(("FAIL", "G1", f"rule {i}: 'to'='{to}' breaks the 26-letter constraint (a-z only)"))

        # E1 ease heuristic on erosion: count sounds, so t > th is not longer
        if direction == "erosion" and len(sounds_of(to)) > len(sounds_of(frm)):
            findings.append(("WARN", "E1", f"rule {i} '{frm}>{to}': erosion rule lengthens; confirm it eases articulation"))

        # K1 decorative consonant digraph in output
        if is_consonant_digraph(to) and to not in KNOWN_DIGRAPHS and to[0] != to[1]:
            findings.append(("WARN", "K1", f"rule {i}: '{to}' is a consonant digraph outside the known set"))

        # O1 feeding (info)
        for j, prev_to in outputs_so_far:
            if wave_of[j] == wave_of[i] and prev_to and prev_to in frm and prev_to != frm:
                findings.append(("INFO", "O1", f"rule {i} '{frm}>' consumes output of rule {j} ('>{prev_to}') — feeding chain"))
                break
        outputs_so_far.append((i, to))

    # I1 inverse pairs
    for a in range(len(rules)):
        for b in range(a + 1, len(rules)):
            ra, rb = rules[a], rules[b]
            if wave_of[a] != wave_of[b]:
                continue
            if ra.get("to") and ra.get("to") == rb.get("from") and rb.get("to") == ra.get("from"):
                findings.append(("FAIL", "I1", f"rules {a}/{b} cancel: '{ra['from']}>{ra['to']}' then '{rb['from']}>{rb['to']}'"))

    return findings


SAMPLE_WORDS = ["Katavo", "Peloria", "Bagoron", "Sithane", "Keleth", "-mordun", "-gathek", "Oronith"]


def main(path):
    with open(path) as f:
        data = json.load(f)
    packs = data["drift_packs"]

    fails = warns = 0
    for pid, pack in packs.items():
        print(f"\n[{pid}]  ({pack.get('effectFamily')}/{pack.get('direction')} · {pack.get('appliesTo')})")
        findings = check_pack(pid, pack)
        if not any(sev == "FAIL" for sev, _, _ in findings):
            # demo only when structurally sound
            done = []
            for wave in pack["waves"]:
                done += wave["rules"]
                demo = "   ".join(f"{w} → {apply_rules(done, w)}" for w in SAMPLE_WORDS)
                print(f"  after {wave['stage']:6}: {demo}")
        for sev, code, msg in findings:
            print(f"  {sev:4} {code}  {msg}")
            if sev == "FAIL":
                fails += 1
            elif sev == "WARN":
                warns += 1
        if not findings:
            print("  schema clean")

    print(f"\n== {fails} failure(s), {warns} warning(s) across {len(packs)} pack(s) ==")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "drift-packs.json"))
