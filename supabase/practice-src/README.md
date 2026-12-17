# Ejercicios de Práctica — fuentes

Contenido de la sección **Práctica** del alumno (`/alumno/practica`): 50 ejercicios por nivel (A2–C2).

- `common.py` — mini-DSL (`C`, `TF`, `BANK`, `TYPE`, `PAIRS`, `ORDER`, `ERR`, `SORT`, `SEQ`, `TR`) y validador.
- `a2.py` … `c2.py` — contenido de cada nivel.
- `build.py` — valida y genera `../migrations/056…060_practica_<nivel>.sql`.

```bash
python3 build.py            # todos los niveles
python3 build.py B2 C1      # solo algunos
```

Las migraciones llaman a `_acertlio_load_practice(jsonb)` (migración 055), que hace upsert por `slug`,
así que se pueden volver a aplicar sin duplicar ejercicios. Escribe las frases de `ERR` como cadenas literales.
