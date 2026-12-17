"""Valida los ejercicios de Práctica y genera el SQL de carga (uno por nivel)."""
import importlib, json, os, sys
from collections import Counter
from common import validate, finalize, n_items

PARTS = {
    "A2": ["r_notices", "r_matching", "r_long", "r_vocab", "r_grammar", "w_email", "w_story"],
    "B1": ["r_notices", "r_matching", "r_long", "r_gapped", "r_vocab", "r_grammar", "w_email", "w_part2"],
}
for lv in ("B2", "C1", "C2"):
    PARTS[lv] = ["uoe_vocab", "uoe_grammar", "uoe_wordform", "uoe_transform", "r_long", "r_gapped", "r_matching", "w_essay", "w_part2"]

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "migrations")
NUM = {"A2": "056", "B1": "057", "B2": "058", "C1": "059", "C2": "060"}

levels = sys.argv[1:] or ["A2", "B1", "B2", "C1", "C2"]
ok = True
for lv in levels:
    m = importlib.import_module(lv.lower())
    errs = validate(lv, m.EX, PARTS[lv])
    data = finalize(lv, m.EX)
    fmts = Counter(e["format"] for e in data)
    parts = Counter(e["part_key"] for e in data)
    items = sum(n_items(e) for e in data)
    print(f"{lv}: {len(data)} ejercicios · {items} ítems · formatos {dict(fmts)}")
    print(f"    partes {dict(parts)}")
    for e in errs:
        print("   ERROR", e)
    ok &= not errs
    js = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    assert "$px$" not in js
    with open(os.path.join(OUT, f"{NUM[lv]}_practica_{lv.lower()}.sql"), "w") as f:
        f.write(f"-- ACERTLIO — Ejercicios de Práctica {lv} ({len(data)}). Contenido original. Requiere migración 055.\n")
        f.write(f"select _acertlio_load_practice($px${js}$px$::jsonb);\n")
print("OK" if ok else "HAY ERRORES")
