import importlib
from common import validate, stats, to_sql, helper_sql
import os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "migrations") + os.sep
open(D + "048_funcion_cargar_mock.sql", "w").write(helper_sql())
mods = [("a2", "049_load_a2_mock_04.sql", "ACERTLIO — Mock A2-04 (Naturaleza y aire libre)"),
        ("b1", "050_load_b1_mock_04.sql", "ACERTLIO — Mock B1-04 (Home and community)"),
        ("b2", "051_load_b2_mock_04.sql", "ACERTLIO — Mock B2-04 (Health & wellbeing)"),
        ("c1", "052_load_c1_mock_04.sql", "ACERTLIO — Mock C1-04 (Cities and urban life)"),
        ("c2", "053_load_c2_mock_02.sql", "ACERTLIO — Mock C2-02 (Memory and the past)")]
ok = True
for name, fn, header in mods:
    m = importlib.import_module(name)
    errs = validate(m.DOC, m.EXPECTED)
    for e in errs: print(name, "ERROR:", e)
    ok &= not errs
    open(D + fn, "w").write(to_sql(m.DOC, header))
print("OK" if ok else "HAY ERRORES")
