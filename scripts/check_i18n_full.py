#!/usr/bin/env python3
"""Fork-private gate for the full catalogue. Run by hand, not by CI.

What this watches
-----------------
`apps/web/src/lib/i18n/full/` is the fork's second translation table — the one
the official mechanism knows nothing about, because `MAX_UNTRANSLATED = 6` in
`scripts/check_i18n_keys.py` is a *global* ceiling across twelve locales and
cannot hold 3,000+ Chinese strings. That separation is what keeps the official
gate meaningful, and it also means **nothing official checks this directory**:
`check_i18n_keys.py` walks `messages/*.ts` and would report a full catalogue as
neither translated nor unknown, because it never opens it.

So this file is the arm the separation gives up, and it is deliberately narrow:

1. **One flat level, in both files.** Keys are English sentences
   (`'Save retention policy'`) or sentences plus a context label
   (`'Open||case'`), so the lookup is an exact match, not a walk over `.`.
   A nested object would be silently unreachable at runtime — the sentence it
   holds renders English, which looks correct and is never noticed — so
   nesting is fatal here rather than tolerated.
2. **`enFull` is a registry, not a translation.** Every value must equal its
   own sentence (`'Save retention policy': 'Save retention policy'`), and a
   context entry must map to the bare sentence (`'Open||case': 'Open'`). This
   is the invariant that makes "degrade to English" the same thing as "render
   the component's own text": an English value that drifted from its key would
   quietly change the English console the moment a component adopted it. The
   context label itself must be a short lowercase kebab token — a convention
   that is only documented is a convention that is only followed until the next
   contributor.
3. **Key sets, asymmetrically.** A key in `zhFull` and not in `enFull` is fatal:
   there is no English to degrade to, so the lookup falls through to the raw
   key. The opposite direction — in `enFull`, not yet in `zhFull` — is
   **backlog**, and it is counted and listed rather than failed: during a
   3,000-sentence migration, an untranslated sentence that renders its English
   original is the designed, visible, correct state. Failing it would make the
   gate refuse every commit until the migration were finished, which is the
   same as not running it.
4. **Placeholders match, as multisets.** A translation that drops `{count}`
   renders a sentence with no number in it; one that renames it renders the
   braces. Counting rather than comparing sets catches the second `{count}`
   that got dropped from a sentence with two.
5. **No empty strings.** An empty value renders as nothing at all, which is the
   one outcome indistinguishable from correct empty copy.
6. **No Traditional characters.** The catalogue is 简体中文 (`zh`); a
   Traditional glyph that slipped in through a copy-paste from a Taiwan or
   Hong Kong source is invisible to a reader of the other script and shows up
   as a single wrong character in the middle of a correct sentence. The list is
   a high-frequency sample, not a complete converter: it catches the glyphs
   that actually travel in security-dashboard copy.
7. **Every Chinese value is Chinese.** A value with no CJK character at all is
   usually an English string pasted into `zhFull` and never translated — the
   silent failure that makes a translated page look machine-made. Product and
   standard names legitimately stay Latin (`EASM`, `SLA`, `MTTR`, `OCSF`), so
   those are exempted **by exact key or exact value, with the reason written
   beside them**. There is no prefix or substring rule: `xxx*` would whitelist
   every future string that starts the same way, which is how an exemption
   turns into a hole.

What this deliberately does not do
----------------------------------
It does not import the official gate's internals — only `repo_root` from
`gate_toolkit`, which every gate in this tree uses to agree on what the
repository is. Parsing the catalogue is re-done here because the official
parser returns keys only, and half of what this gate checks is *values*.

It is **not** in CI and it does not replace `check_i18n_keys.py`. The official
gate stays the authority on `messages/**`; this one is run by the person doing
the migration, before a batch commit.

Known limits
------------
Values are read as single string literals. A template literal is read as opaque
text, so `${...}` inside one is not evaluated here — that would already be a
bug at runtime, since placeholders in this catalogue are `{name}`.

Keys and values are compared **in source form**, with escapes left as written.
An apostrophe written as `\\'` is the same text on the key side and the value
side, so the identity check still holds; what is not checked is whether the
runtime string equals the component's text after unescaping. Sentence keys make
that form reachable (`Couldn\\'t load the policy`), which is why it is written
down here rather than assumed.
"""

from __future__ import annotations

import argparse
import re
import sys
from collections import Counter
from collections.abc import Sequence
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from gate_toolkit import repo_root  # noqa: E402

REPO_ROOT = repo_root()
FULL_DIR = REPO_ROOT / "apps" / "web" / "src" / "lib" / "i18n" / "full"
EN_NAME = "enFull"
ZH_NAME = "zhFull"

#: The separator between a sentence and its disambiguating context label.
CTX_SEPARATOR = "||"

#: A context label: lowercase, kebab. Short by construction — `case`,
#: `marketplace`, `dialog-title` — because the label is a lookup detail, not a
#: namespace.
_CTX_LABEL_RE = re.compile(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*")

#: High-frequency Traditional glyphs, each the Traditional form of a Simplified
#: character that appears in console copy. Thirty-one of them: enough to catch
#: pasted Traditional text, few enough that every entry can be read and judged.
#: A character that is correct in both scripts (e.g. 中, 文) is not here.
TRADITIONAL_CHARS: tuple[str, ...] = (
    "這", "個", "們", "為", "與",
    "後", "來", "時", "間", "開",
    "關", "設", "訊", "檔", "統",
    "執", "應", "據", "點", "線",
    "檢", "視", "務", "員", "標",
    "準", "確", "認", "證", "選",
    "擇",
)

#: Exactly-matched exemptions, by key. Empty count is the healthy state.
#:
#: The class of value this exists for: product and standard names that are
#: written in Latin script in every locale — MTTR, EASM, SLA, MITRE, OCSF, CSV,
#: MSSP, EDR, NDR, XDR, WAF, CDN, API, AI, SOC. An entry goes here only when a
#: real key needs it, with the reason beside it, and both directions are
#: checked below: an exemption that is no longer needed, or that names a key
#: the catalogue does not have, fails the run rather than sitting here.
ALLOW_NON_CJK_KEYS: dict[str, str] = {}

#: Exactly-matched exemptions, by value, for a string that is the same in every
#: locale. Same rules as above; no wildcards.
ALLOW_NON_CJK_VALUES: dict[str, str] = {
    # Key: `.` — rendered at apps/web/src/components/settings/SettingsView.tsx:1755,
    # the sentence ending `See <a>…</a>.` in the air-gap paragraph. It is a JSX node
    # of one character, so Chinese can only render it as `。`; U+3002 sits outside
    # the three CJK ranges checked above, so the check would otherwise report a
    # correctly translated full stop as an untranslated one.
    "。": "full stop: punctuation-only, no Han glyph exists",
}

_CJK_RE = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]")
_PLACEHOLDER_RE = re.compile(r"\{(\w+)\}")


class CatalogueError(RuntimeError):
    """A catalogue that could not be read."""


# ─── Parsing ──────────────────────────────────────────────────────────────


def _skip_string(source: str, start: int) -> int:
    """Index just past the string literal opening at ``start``."""
    quote = source[start]
    i = start + 1
    while i < len(source):
        ch = source[i]
        if ch == "\\":
            i += 2
            continue
        if ch == quote:
            return i + 1
        i += 1
    return len(source)


def _strip_comments(source: str) -> str:
    """Remove line and block comments without touching string contents."""
    out: list[str] = []
    i = 0
    quote: str | None = None
    while i < len(source):
        ch = source[i]
        if quote:
            out.append(ch)
            if ch == "\\" and i + 1 < len(source):
                out.append(source[i + 1])
                i += 2
                continue
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in "\"'`":
            quote = ch
            out.append(ch)
            i += 1
            continue
        if source.startswith("//", i):
            while i < len(source) and source[i] != "\n":
                i += 1
            continue
        if source.startswith("/*", i):
            end = source.find("*/", i + 2)
            i = len(source) if end == -1 else end + 2
            continue
        out.append(ch)
        i += 1
    return "".join(out)


def parse_catalogue(source: str, name: str) -> tuple[dict[str, str], list[str], list[str]]:
    """``(leaves, non_string_leaves, nested_paths)`` of ``export const name``.

    Walks braces instead of matching ``word:`` across the file, for the two
    reasons the official parser records: a docstring or a comment that names a
    key is not a key, and ``'{count} alerts'`` must not open a nesting level.
    The difference here is that the *values* are wanted too, which is why this
    is not simply the official parser reused — and that nesting is *reported*
    rather than flattened: this catalogue is one flat level, so a nested path is
    a defect the gate has to name, not a shape to walk.

    ``nested_paths`` lists the dotted paths of every leaf found below the first
    level. Empty is the healthy state.
    """
    body = _strip_comments(source)

    anchor = re.search(rf"export\s+const\s+{re.escape(name)}\b[^=]*=\s*\{{", body)
    if anchor is None:
        raise CatalogueError(f"no `export const {name} = {{` literal found")

    token = re.compile(r"""\s*(?:([A-Za-z_$][A-Za-z0-9_$]*)|'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")\s*:""")

    leaves: dict[str, str] = {}
    non_string: list[str] = []
    nested: list[str] = []
    stack: list[str] = []
    pending: str | None = None
    depth = 0
    i = anchor.end() - 1

    while i < len(body):
        ch = body[i]

        if ch in "\"'`":
            end = _skip_string(body, i)
            if pending is not None:
                path = ".".join([*stack, pending])
                leaves[path] = body[i + 1 : end - 1]
                if stack:
                    nested.append(path)
                pending = None
            i = end
            continue

        if ch == "{":
            depth += 1
            if pending is not None:
                stack.append(pending)
                pending = None
            i += 1
            continue

        if ch == "}":
            depth -= 1
            if stack:
                stack.pop()
            i += 1
            if depth == 0:
                break
            continue

        match = token.match(body, i)
        if match:
            found = match.group(1) or match.group(2) or match.group(3)
            j = match.end()
            while j < len(body) and body[j].isspace():
                j += 1
            if j < len(body) and body[j] in "{\"'`":
                pending = found
                i = j
                continue
            # A computed value, a constant reference, a boolean: not a string
            # this gate can check, and not something a translation file should
            # contain. Reported rather than silently skipped.
            non_string.append(".".join([*stack, found]))
            pending = None
            i = j
            continue

        i += 1

    if depth != 0:
        raise CatalogueError("the exported object literal never closes")
    return leaves, non_string, nested


# ─── Checks ───────────────────────────────────────────────────────────────


def split_ctx(key: str) -> tuple[str, str | None]:
    """``(sentence, label)`` — ``label`` is ``None`` for a plain sentence key."""
    sentence, sep, label = key.partition(CTX_SEPARATOR)
    return (sentence, label) if sep else (key, None)


def registry_drift(en: dict[str, str], nested: Sequence[str] = ()) -> list[tuple[str, str, str]]:
    """``(key, value, the sentence it must repeat)`` for every drifting entry.

    Paths reported as nested are skipped: their dotted form is an artefact of
    the parser walking into an object, not a sentence the value should repeat,
    so reporting them here would print a "must be" that nobody can satisfy.
    They are already fatal under the shape check.
    """
    skipped = set(nested)
    drift: list[tuple[str, str, str]] = []
    for key in sorted(en):
        if key in skipped:
            continue
        sentence, _ = split_ctx(key)
        if en[key] != sentence:
            drift.append((key, en[key], sentence))
    return drift


def invalid_ctx_labels(keys: list[str]) -> list[str]:
    """Context keys whose label is not a short lowercase kebab token."""
    return [key for key in sorted(keys) if (label := split_ctx(key)[1]) is not None and not _CTX_LABEL_RE.fullmatch(label)]


def key_drift(en: dict[str, str], zh: dict[str, str]) -> tuple[list[str], list[str]]:
    """``(backlog, fatal)`` — in en not zh (counted), in zh not en (fatal)."""
    return sorted(set(en) - set(zh)), sorted(set(zh) - set(en))


def placeholder_drift(en: dict[str, str], zh: dict[str, str]) -> list[tuple[str, list[str], list[str]]]:
    """Keys whose placeholder multisets differ, with both sides, sorted."""
    drift: list[tuple[str, list[str], list[str]]] = []
    for key in sorted(set(en) & set(zh)):
        expected = sorted(_PLACEHOLDER_RE.findall(en[key]))
        found = sorted(_PLACEHOLDER_RE.findall(zh[key]))
        if Counter(expected) != Counter(found):
            drift.append((key, expected, found))
    return drift


def empty_values(catalogue: dict[str, str]) -> list[str]:
    return sorted(key for key, value in catalogue.items() if not value.strip())


def traditional_hits(catalogue: dict[str, str]) -> list[tuple[str, str]]:
    hits: list[tuple[str, str]] = []
    for key in sorted(catalogue):
        for char in catalogue[key]:
            if char in TRADITIONAL_CHARS:
                hits.append((key, char))
    return hits


def non_cjk_values(catalogue: dict[str, str]) -> list[tuple[str, str]]:
    """Values carrying no CJK character at all — the untranslated-looking ones."""
    return [
        (key, catalogue[key])
        for key in sorted(catalogue)
        if not _CJK_RE.search(catalogue[key])
    ]


def exemption_drift(catalogue: dict[str, str]) -> tuple[list[str], list[str], list[str]]:
    """``(unexempted, stale_keys, stale_values)``.

    An exemption is only worth its line if it is being used: one that names a
    key the catalogue lacks, or a value nothing renders, is a hole with a
    comment over it, and it will happily cover the next string that looks the
    same. Both directions are therefore failures.
    """
    unexempted = [
        key
        for key, value in non_cjk_values(catalogue)
        if key not in ALLOW_NON_CJK_KEYS and value not in ALLOW_NON_CJK_VALUES
    ]
    stale_keys = sorted(set(ALLOW_NON_CJK_KEYS) - set(catalogue))
    used_values = {value for _, value in non_cjk_values(catalogue)}
    stale_values = sorted(set(ALLOW_NON_CJK_VALUES) - used_values)
    return unexempted, stale_keys, stale_values


# ─── Self-test ────────────────────────────────────────────────────────────


def _self_test() -> int:
    failures = 0

    def report(name: str, ok: bool, detail: str = "") -> None:
        nonlocal failures
        failures += 0 if ok else 1
        print(f"  {'PASS' if ok else 'FAIL'}  {name}")
        if not ok and detail:
            print(f"        {detail}")

    # The parser's whole job is to read the nesting the runtime sees and
    # nothing else. Each sample below is a shape that a regex over the file
    # gets wrong, plus the two shapes that broke the official parser first.
    parser_cases: tuple[tuple[str, str, str, dict[str, str], list[str], list[str]], ...] = (
        (
            EN_NAME,
            "a key named only in a comment is not a key",
            """
            /**
             * A docstring naming a decoy: ghost: 'not mine'
             */
            export const enFull = {
              // nav.alerts: 'comment, not a key'
              Retention: 'Retention',
            } as const;
            """,
            {"Retention": "Retention"},
            [],
            [],
        ),
        (
            EN_NAME,
            "a brace inside a value does not open a nesting level",
            """
            export const enFull = {
              '{count} alerts are open': '{count} alerts are open',
            } as const;
            """,
            {"{count} alerts are open": "{count} alerts are open"},
            [],
            [],
        ),
        (
            ZH_NAME,
            "a nested object is read and reported as nested",
            """
            export const zhFull = {
              settings: { retentionPanel: { title: '保留期', save: '保存' } },
            };
            """,
            {"settings.retentionPanel.title": "保留期", "settings.retentionPanel.save": "保存"},
            [],
            ["settings.retentionPanel.title", "settings.retentionPanel.save"],
        ),
        (
            EN_NAME,
            "a comment between entries does not eat the next one",
            """
            export const enFull = {
              'Save': 'Save',
              // 'Dropped': 'shadowed by the comment'
              /* 'Also dropped': 'also a comment' */
              'Retention': 'Retention',
            } as const;
            """,
            {"Save": "Save", "Retention": "Retention"},
            [],
            [],
        ),
        (
            EN_NAME,
            "a sentence key with spaces, punctuation and a context label",
            """
            export const enFull = {
              'Could not load the retention policy': 'Could not load the retention policy',
              'Open||case': 'Open',
            } as const;
            """,
            {
                "Could not load the retention policy": "Could not load the retention policy",
                "Open||case": "Open",
            },
            [],
            [],
        ),
        (
            EN_NAME,
            "a non-string value is reported rather than parsed",
            """
            export const enFull = {
              'Retention': 'Retention',
              'Odd value': true,
            } as const;
            """,
            {"Retention": "Retention"},
            ["Odd value"],
            [],
        ),
    )

    for export_name, name, source, want_leaves, want_non_string, want_nested in parser_cases:
        try:
            leaves, non_string, nested = parse_catalogue(source, export_name)
            ok = leaves == want_leaves and non_string == want_non_string and nested == want_nested
            report(name, ok, f"leaves={leaves} non_string={non_string} nested={nested}")
        except CatalogueError as exc:
            report(name, False, str(exc))

    # A catalogue that is not there at all must not be reported as agreeing
    # with itself.
    try:
        parse_catalogue("export const other = { a: 'x' };", "enFull")
        report("a missing export is an error, not an empty catalogue", False, "parsed instead")
    except CatalogueError:
        report("a missing export is an error, not an empty catalogue", True)

    # 2 — the registry invariant. The three samples are the three ways an
    # English value can drift: a tidied wording, a context entry mapped to the
    # suffixed key instead of the sentence, and a plain identity that is fine.
    report(
        "a tidied en value drifts from its sentence",
        registry_drift({"Retention": "Data retention"}) == [("Retention", "Data retention", "Retention")],
    )
    report(
        "a context entry must repeat the bare sentence, not the suffixed key",
        registry_drift({"Open||case": "Open||case"}) == [("Open||case", "Open||case", "Open")],
    )
    report(
        "a correct identity and a correct context entry do not drift",
        registry_drift({"Save retention policy": "Save retention policy", "Open||case": "Open"}) == [],
    )

    report(
        "a lowercase kebab context label is valid",
        invalid_ctx_labels(["Open||case", "Open||dialog-title", "Open||case2"]) == [],
    )
    report(
        "a capitalised, spaced or underscored context label is invalid",
        invalid_ctx_labels(["Open||Case", "Open||two words", "Open||case_1", "Open||", "Open"]) == [
            "Open||",
            "Open||Case",
            "Open||case_1",
            "Open||two words",
        ],
    )

    # 3 — the asymmetric key sets. This is the check that must *not* fail on a
    # lagging translation, and must fail on a key with no English behind it.
    en = {"A": "A", "B": "B"}
    zh = {"A": "甲", "C": "丙"}
    backlog, fatal = key_drift(en, zh)
    report(
        "an en key the translation lags on is backlog, not a failure",
        backlog == ["B"] and fatal == ["C"],
        f"backlog={backlog} fatal={fatal}",
    )
    backlog, fatal = key_drift({"A": "A"}, {"A": "甲"})
    report("a fully covered catalogue has no backlog and no fatal keys", backlog == [] and fatal == [])

    # 4 — placeholders
    report(
        "a dropped or renamed placeholder is a mismatch",
        [key for key, _, _ in placeholder_drift({"a.b": "{count} alerts", "a.c": "{a} and {b}"}, {"a.b": "{n} 条", "a.c": "{a}"})]
        == ["a.b", "a.c"],
    )
    report(
        "a repeated placeholder is counted, not deduplicated",
        [key for key, _, _ in placeholder_drift({"a.b": "{n} {n}"}, {"a.b": "{n}"})] == ["a.b"],
    )
    report(
        "matching placeholders in another order are not a mismatch",
        placeholder_drift({"a.b": "{a} {b}"}, {"a.b": "{b} {a}"}) == [],
    )

    # 5 — empty strings
    report("an empty value is reported", empty_values({"a.b": "", "a.c": "   ", "a.d": "x"}) == ["a.b", "a.c"])

    # 6 — Traditional characters
    report(
        "a Traditional glyph is reported with its key",
        traditional_hits({"a.b": "這個設定"}) == [("a.b", "這"), ("a.b", "個"), ("a.b", "設")],
    )
    report("a Simplified value is not", traditional_hits({"a.b": "这个设置"}) == [])
    report(
        "the Traditional list is 31 unique characters",
        len(TRADITIONAL_CHARS) == len(set(TRADITIONAL_CHARS)) == 31,
        f"count={len(TRADITIONAL_CHARS)} unique={len(set(TRADITIONAL_CHARS))}",
    )

    # 7 — the exemption is exact-match only, in both directions. Each sample is
    # the behaviour a wildcard would have hidden.
    original_keys, original_values = dict(ALLOW_NON_CJK_KEYS), dict(ALLOW_NON_CJK_VALUES)
    try:
        ALLOW_NON_CJK_VALUES.clear()
        ALLOW_NON_CJK_VALUES["EASM"] = "product name, written in Latin script in every locale"
        unexempted, stale_keys, stale_values = exemption_drift({"a.easm": "EASM", "a.mttr": "MTTR"})
        report(
            "a whitelisted value passes, an unlisted one is reported",
            unexempted == ["a.mttr"] and stale_keys == [] and stale_values == [],
            f"unexempted={unexempted} stale_keys={stale_keys} stale_values={stale_values}",
        )
        unexempted, _, stale_values = exemption_drift({"a.soc": "SOC IP"})
        report(
            "a whitelisted value does not cover a longer string that contains it",
            unexempted == ["a.soc"] and stale_values == ["EASM"],
            f"unexempted={unexempted} stale_values={stale_values}",
        )
        ALLOW_NON_CJK_KEYS["a.gone"] = "key the catalogue does not have"
        _, stale_keys, _ = exemption_drift({"a.other": "其他"})
        report("an exemption naming a key the catalogue lacks is stale", stale_keys == ["a.gone"])
        ALLOW_NON_CJK_KEYS.clear()
    finally:
        ALLOW_NON_CJK_KEYS.clear()
        ALLOW_NON_CJK_KEYS.update(original_keys)
        ALLOW_NON_CJK_VALUES.clear()
        ALLOW_NON_CJK_VALUES.update(original_values)

    print()
    if failures:
        print(f"check_i18n_full.py: self-test FAILED ({failures})")
        return 1
    print("check_i18n_full.py: self-test OK")
    return 0


# ─── The gate ─────────────────────────────────────────────────────────────


def check() -> int:
    if not FULL_DIR.is_dir():
        print(
            f"check_i18n_full.py: {FULL_DIR.relative_to(REPO_ROOT)} is missing — refusing to report agreement on a catalogue it never opened",
            file=sys.stderr,
        )
        return 2

    catalogues: dict[str, dict[str, str]] = {}
    nested: dict[str, list[str]] = {}
    for name in (EN_NAME, ZH_NAME):
        path = FULL_DIR / f"{name}.ts"
        if not path.is_file():
            print(f"check_i18n_full.py: {path.name} is missing", file=sys.stderr)
            return 2
        try:
            leaves, non_string, nested_paths = parse_catalogue(path.read_text(encoding="utf-8"), name)
        except CatalogueError as exc:
            print(f"check_i18n_full.py: {path.name}: {exc}", file=sys.stderr)
            return 2
        if not leaves and not non_string:
            print(
                f"check_i18n_full.py: parsed zero keys from {path.name} — refusing to report agreement it never measured",
                file=sys.stderr,
            )
            return 2
        catalogues[name] = leaves
        nested[name] = nested_paths
        print(f"i18n/full: {path.name} has {len(leaves)} key(s)")

    en, zh = catalogues[EN_NAME], catalogues[ZH_NAME]
    failed = False

    # 1 — one flat level
    print(f"\n[1] shape: {len(nested[EN_NAME])} nested path(s) in {EN_NAME}.ts, {len(nested[ZH_NAME])} in {ZH_NAME}.ts")
    for name in (EN_NAME, ZH_NAME):
        if nested[name]:
            failed = True
            for path in nested[name]:
                print(f"    nested:   {name}.ts: {path}")
            print("      A sentence key is matched exactly, not walked: a nested entry")
            print("      is unreachable and renders English, which looks correct.")

    # 2 — enFull is a registry
    drift = registry_drift(en, nested[EN_NAME])
    bad_labels = invalid_ctx_labels(list(en) + list(zh))
    print(
        f"\n[2] {EN_NAME} registry: {len(drift)} value(s) differ from their sentence, "
        f"{len(bad_labels)} context label(s) malformed"
    )
    if drift:
        failed = True
        for key, value, expected in drift:
            print(f"    {key!r}: {value!r} — must be {expected!r}")
        print("      The English side is a registry: a value that differs from its key")
        print("      changes the English console the moment a component adopts it.")
    if bad_labels:
        failed = True
        for key in bad_labels:
            print(f"    {key!r}: context label must be lowercase kebab (e.g. `case`, `dialog-title`)")

    # 3 — key sets, asymmetric
    backlog, unknown = key_drift(en, zh)
    print(
        f"\n[3] key sets: {len(unknown)} in {ZH_NAME} but not {EN_NAME} (fatal), "
        f"{len(backlog)} backlog ({EN_NAME} only, renders English)"
    )
    if unknown:
        failed = True
        for key in unknown:
            print(f"    unknown:  {key}")
        print("      These have no English to degrade to, so they render the key.")
    if backlog:
        for key in backlog:
            print(f"    backlog:  {key}")
        print("      Untranslated rather than wrong: each renders its English sentence.")

    # 4 — placeholders
    drift_ph = placeholder_drift(en, zh)
    print(f"\n[4] placeholders: {len(drift_ph)} key(s) differ, across {len(set(en) & set(zh))} shared key(s)")
    if drift_ph:
        failed = True
        for key, expected, found in drift_ph:
            print(f"    {key}: {EN_NAME} {expected} vs {ZH_NAME} {found}")

    # 5 — empty strings
    for name, catalogue in ((EN_NAME, en), (ZH_NAME, zh)):
        blanks = empty_values(catalogue)
        print(f"\n[5] empty values in {name}.ts: {len(blanks)}")
        if blanks:
            failed = True
            for key in blanks:
                print(f"    {key}: ''")

    # 6 — Traditional characters
    hits = traditional_hits(zh)
    print(f"\n[6] Traditional characters in {ZH_NAME}.ts: {len(hits)}")
    if hits:
        failed = True
        for key, char in hits:
            print(f"    {key}: {char}")

    # 7 — values that are not Chinese
    unexempted, stale_keys, stale_values = exemption_drift(zh)
    print(
        f"\n[7] values with no CJK character in {ZH_NAME}.ts: {len(unexempted)} unexempted, "
        f"{len(ALLOW_NON_CJK_KEYS)} key exemption(s), {len(ALLOW_NON_CJK_VALUES)} value exemption(s)"
    )
    if unexempted:
        failed = True
        for key in unexempted:
            print(f"    {key}: {zh[key]!r}")
        print("      Translate it, or exempt it by exact key or exact value with the")
        print("      reason written beside the entry in ALLOW_NON_CJK_KEYS/VALUES.")
    if stale_keys:
        failed = True
        for key in stale_keys:
            print(f"    stale exemption (no such key in {ZH_NAME}.ts): {key}")
    if stale_values:
        failed = True
        for value in stale_values:
            print(f"    stale exemption (no value renders it): {value!r}")

    print()
    coverage = f"{len(set(en) & set(zh))} of {len(en)} translated"
    if failed:
        print(f"check_i18n_full.py: FAIL — {coverage}, {len(backlog)} backlog")
        return 1

    print(
        f"check_i18n_full.py: OK — {len(en)} sentence(s) registered, {coverage} "
        f"({len(backlog)} backlog), matching placeholders, no blanks, no Traditional "
        "glyphs, every Chinese value in Chinese."
    )
    return 0


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--self-test", action="store_true", help="verify the parser and the checks")
    args = parser.parse_args()
    return _self_test() if args.self_test else check()


if __name__ == "__main__":
    raise SystemExit(main())
