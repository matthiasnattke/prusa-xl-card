#!/usr/bin/env python3
"""Checks translations/*.json and builds the language file of the card.

  python3 tools/build_translations.py          check, then write the language file and the table in TRANSLATING.md
  python3 tools/build_translations.py --check  check only

No extra packages needed. You do not have to run this for a translation: GitHub does it for you.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TR = ROOT / "translations"
CARD = json.loads((ROOT / "hacs.json").read_text(encoding="utf-8"))["filename"]
OUT = ROOT / CARD.replace(".js", "-lang.js")
# These parts must stay exactly as they are: placeholders, IDs, file and product names.
KEEP = re.compile(r"\{\d\}|sensor\.station_|binary_sensor\.warning_|prusa_xl|rest_command|configuration\.yaml|README|FRITZ!Box|Spoolman|Zambretti")


def check(name, data, keys):
    if not isinstance(data, dict):
        return [f"{name}: the file must be a list of \"English\": \"translation\" pairs in curly brackets"]
    errors = [f'{name}: the text "{k}" is not used by the card' for k in data if k not in keys]
    for key in keys:
        text = data.get(key, "")
        if not isinstance(text, str):
            errors.append(f'{name}: "{key}": the translation must be text in quotation marks')
            continue
        # Translations end up in the page, so they must never contain markup.
        if re.search(r"[<>&\x00-\x1f]", text) or ('"' in text and '"' not in key):
            errors.append(f'{name}: "{key}": the characters < > & and " are not allowed')
        if text and sorted(KEEP.findall(key)) != sorted(KEEP.findall(text)):
            errors.append(f'{name}: "{key}": please keep these parts unchanged: {", ".join(sorted(set(KEEP.findall(key)))) or "none expected"}')
        if len(text) > 3 * len(key) + 60:
            errors.append(f'{name}: "{key}": the translation is far too long')
    return errors


def main():
    keys = list(json.loads((TR / "_template.json").read_text(encoding="utf-8")))
    info = json.loads((TR / "_languages.json").read_text(encoding="utf-8"))
    errors, langs = [], {}
    for path in sorted(TR.glob("*.json")):
        if path.name.startswith("_"):
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except ValueError as err:
            errors.append(f"{path.name}: not valid JSON – often a missing comma or quotation mark ({err})")
            continue
        errors += check(path.name, data, keys)
        if path.stem not in info:
            errors.append(f"{path.name}: unknown language code, please add it to translations/_languages.json")
        langs[path.stem] = data
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    missing = {code: [k for k in keys if not data.get(k)] for code, data in langs.items()}
    print(f"{len(langs)} languages, {len(keys)} texts, all fine.")
    for code, lack in missing.items():
        if lack:
            print(f"  {code}: {len(lack)} texts still missing (shown in English)")
    if "--check" in sys.argv:
        return
    head = (ROOT / "tools" / "language_template.js").read_text(encoding="utf-8")
    # Texts are stored once and in the same order for every language, which keeps the file small.
    body = "const KEYS = " + json.dumps(keys, ensure_ascii=False) + ";\nconst TEXTS = {\n"
    body += "".join(f"  {json.dumps(c)}: {json.dumps([d.get(k, '') for k in keys], ensure_ascii=False)},\n" for c, d in langs.items())
    body += "};\n"
    body += "export const load = (lang) => (TEXTS[lang] ? build(kit(lang, Object.fromEntries(KEYS.map((k, i) => [k, TEXTS[lang][i]])))) : null);\n"
    OUT.write_text(head + body, encoding="utf-8")
    guide = ROOT / "TRANSLATING.md"
    text = guide.read_text(encoding="utf-8")
    rows = ["| Code | Language | Texts | Checked by a native speaker |", "|---|---|---|---|"]
    for code, data in sorted(langs.items(), key=lambda x: info[x[0]]["name"]):
        done = len(keys) - len(missing[code])
        who = info[code].get("checked_by") or "not yet – [be the first](../../edit/main/translations/%s.json)" % code
        rows.append(f"| [`{code}`](translations/{code}.json) | {info[code]['name']} | {done} of {len(keys)} | {who} |")
    a, b = "<!-- table:start -->", "<!-- table:end -->"
    guide.write_text(text.split(a)[0] + a + "\n" + "\n".join(rows) + "\n" + b + text.split(b)[1], encoding="utf-8")


main()
