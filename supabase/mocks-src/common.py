"""Builders, validación y generación de SQL para cargar mocks en Acertlio."""
import json
import re

BLANK = "____"


def mc(num, stem, correct, opts, context=None, points=1, qtype="multiple_choice"):
    letters = "ABCD"[: len(opts)]
    q = {
        "number": num,
        "type": qtype,
        "stem": stem,
        "correct": correct,
        "points": points,
        "options": [{"letter": l, "text": t} for l, t in zip(letters, opts)],
    }
    if context:
        q["context"] = context
    return q


def mc_cloze(num, stem, correct, opts):
    return mc(num, stem, correct, opts, qtype="multiple_choice_cloze")


def open_q(num, stem, correct, context=None, points=1):
    q = {"number": num, "type": "open_cloze", "stem": stem, "correct": correct, "points": points}
    if context:
        q["context"] = context
    return q


def word_form(num, base, correct):
    return open_q(num, base, correct, {"base_word": base})


def kwt(num, original, key, lead_in, lead_out, correct):
    stem = f"Original: {original} | Palabra clave: {key.upper()} | Reescribe: {lead_in} ______ {lead_out}"
    return open_q(
        num,
        stem,
        correct,
        {"original_sentence": original, "key_word": key.upper(), "lead_in": lead_in, "lead_out": lead_out},
        points=2,
    )


def match(num, stem, correct):
    return {"number": num, "type": "multiple_matching", "stem": stem, "correct": correct, "points": 1}


def gap(num, correct):
    return match(num, f"Gap {num}", correct)


def writing(num, stem, context, points=20):
    return {"number": num, "type": "writing_task", "stem": stem, "correct": None, "points": points, "context": context}


def part(skill, number, title, instructions, settings, questions, time_minutes=None):
    p = {
        "skill": skill,
        "part_number": number,
        "title": title,
        "instructions": instructions,
        "settings": settings,
        "questions": questions,
    }
    if time_minutes is not None:
        p["time_minutes"] = time_minutes
    return p


def opts_list(pairs):
    return [{"letter": l, "text": t} for l, t in pairs]


# ─── Validación ────────────────────────────────────────────────────────

def validate(doc, expected):
    """expected: lista de (n_preguntas, tipo_hint) por part, en orden."""
    errors = []
    parts = doc["parts"]
    if len(parts) != len(expected):
        errors.append(f"nº de parts {len(parts)} != {len(expected)}")
    seen_numbers = []
    for p, (n_exp, hint) in zip(parts, expected):
        tag = f"Part {p['part_number']} ({p['title']})"
        qs = p["questions"]
        if len(qs) != n_exp:
            errors.append(f"{tag}: {len(qs)} preguntas, esperaba {n_exp}")
        st = p["settings"]
        if st.get("question_type_hint") != hint:
            errors.append(f"{tag}: hint {st.get('question_type_hint')} != {hint}")
        if st.get("expected_count") != len(qs):
            errors.append(f"{tag}: expected_count {st.get('expected_count')} != {len(qs)}")
        text = st.get("base_text") or st.get("reading_text") or ""
        mopts = {o["letter"] for o in st.get("matching_options", [])}
        used = []
        for q in qs:
            seen_numbers.append((p["part_number"], q["number"]))
            t = q["type"]
            if t in ("multiple_choice", "multiple_choice_cloze"):
                letters = [o["letter"] for o in q["options"]]
                if q["correct"] not in letters:
                    errors.append(f"{tag} q{q['number']}: correcta {q['correct']} no está en opciones")
                texts = [o["text"].strip().lower() for o in q["options"]]
                if len(set(texts)) != len(texts):
                    errors.append(f"{tag} q{q['number']}: opciones repetidas")
            if t == "multiple_matching":
                if q["correct"] not in mopts:
                    errors.append(f"{tag} q{q['number']}: {q['correct']} no está en matching_options")
                used.append(q["correct"])
            if t == "open_cloze" and not q["correct"]:
                errors.append(f"{tag} q{q['number']}: sin respuesta")
            # gaps presentes en el texto
            if hint in ("multiple_choice_cloze", "open_cloze", "word_formation") or (
                hint == "multiple_matching" and q["stem"].startswith("Gap")
            ):
                marker_new = f"({q['number']}) {BLANK}"
                marker_a2 = f"({q['number']}) ……"
                if marker_new not in text and marker_a2 not in text:
                    errors.append(f"{tag} q{q['number']}: no encuentro el hueco en el texto")
            if hint == "word_formation":
                base = q["context"]["base_word"]
                if f"({q['number']}) {BLANK} [{base}]" not in text:
                    errors.append(f"{tag} q{q['number']}: palabra base [{base}] no está junto al hueco")
                for alt in q["correct"].split("|"):
                    if alt.lower() == base.lower():
                        errors.append(f"{tag} q{q['number']}: la respuesta es igual a la palabra base")
            if t == "open_cloze" and q.get("context", {}).get("key_word"):
                kw = q["context"]["key_word"].lower()
                for alt in q["correct"].split("|"):
                    words = alt.split()
                    if kw not in [w.lower().strip(",.") for w in words]:
                        errors.append(f"{tag} q{q['number']}: '{alt}' no contiene la palabra clave")
                    n = len(words) + sum(w.count("'") for w in words if w.endswith("n't"))
                    lo, hi = doc["kwt_range"]
                    # contracciones cuentan como 2 palabras en Cambridge
                    if not (lo <= n <= hi):
                        errors.append(f"{tag} q{q['number']}: '{alt}' tiene {n} palabras (rango {lo}-{hi})")
        # gapped text: cada opción usada como máximo una vez
        if hint == "multiple_matching" and qs and qs[0]["stem"].startswith("Gap"):
            if len(set(used)) != len(used):
                errors.append(f"{tag}: opción repetida en gapped text {used}")
            extra = len(mopts) - len(used)
            if extra < 1:
                errors.append(f"{tag}: no hay opciones sobrantes")
        # huecos en el texto que no tienen pregunta
        for m in re.finditer(r"\((\d+)\) (?:____|……)", text):
            n = int(m.group(1))
            if n not in [q["number"] for q in qs]:
                errors.append(f"{tag}: el texto tiene un hueco ({n}) sin pregunta")
    # numeración
    level = doc["exam"]["level"]
    nums = [n for _, n in seen_numbers]
    if level != "A2":
        if nums != list(range(1, len(nums) + 1)):
            errors.append(f"numeración global no consecutiva: {nums}")
    return errors


def stats(doc):
    out = []
    for p in doc["parts"]:
        text = p["settings"].get("base_text") or p["settings"].get("reading_text") or ""
        letters = [q["correct"] for q in p["questions"] if q["type"] != "writing_task"]
        out.append(f"  P{p['part_number']:<2} {len(p['questions']):>2}q  {len(text.split()):>4} palabras  claves={''.join(l if len(l)==1 else '·' for l in letters)}")
    return "\n".join(out)


# ─── SQL ───────────────────────────────────────────────────────────────

LOADER = r"""
create or replace function _acertlio_load_mock(doc jsonb) returns uuid
language plpgsql set search_path = public, pg_temp as $fn$
declare
  ex_id uuid; prt jsonb; q jsonb; v_part_id uuid; v_q_id uuid; pi int := 0;
begin
  if exists (
    select 1 from exams
     where level = (doc->'exam'->>'level')::cambridge_level
       and mock_number = (doc->'exam'->>'mock_number')::int
  ) then
    raise exception 'Ya existe un mock % nº %', doc->'exam'->>'level', doc->'exam'->>'mock_number';
  end if;

  insert into exams (title, level, mock_number, description, total_time_minutes, is_published, version)
  values (
    doc->'exam'->>'title',
    (doc->'exam'->>'level')::cambridge_level,
    (doc->'exam'->>'mock_number')::int,
    doc->'exam'->>'description',
    (doc->'exam'->>'total_time_minutes')::int,
    true, 1
  ) returning id into ex_id;

  for prt in select value from jsonb_array_elements(doc->'parts') loop
    insert into exam_parts (exam_id, skill, part_number, title, instructions, time_minutes, order_index, settings)
    values (
      ex_id,
      (prt->>'skill')::exam_skill,
      (prt->>'part_number')::int,
      prt->>'title',
      prt->>'instructions',
      nullif(prt->>'time_minutes', '')::int,
      pi,
      prt->'settings'
    ) returning id into v_part_id;
    pi := pi + 1;

    for q in select value from jsonb_array_elements(prt->'questions') loop
      insert into questions (part_id, question_number, question_type, stem, context, correct_answer, points, order_index)
      values (
        v_part_id,
        (q->>'number')::int,
        (q->>'type')::question_type,
        q->>'stem',
        coalesce(q->'context', '{}'::jsonb),
        q->>'correct',
        (q->>'points')::numeric,
        (q->>'number')::int - 1
      ) returning id into v_q_id;

      if q ? 'options' then
        insert into question_options (question_id, letter, text, is_correct, order_index)
        select v_q_id, o->>'letter', o->>'text', (o->>'letter') = (q->>'correct'), (ord - 1)::int
          from jsonb_array_elements(q->'options') with ordinality as t(o, ord);
      end if;
    end loop;
  end loop;

  return ex_id;
end;
$fn$;
"""


def helper_sql():
    return (
        "-- ACERTLIO — Función interna para cargar mocks desde un documento JSON.\n"
        "-- Solo la puede ejecutar el propietario de la base de datos (no anon ni authenticated).\n"
        + LOADER
        + "\nrevoke all on function _acertlio_load_mock(jsonb) from public, anon, authenticated;\n"
    )


def to_sql(doc, header):
    payload = {"exam": doc["exam"], "parts": doc["parts"]}
    js = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    assert "$mock$" not in js
    return f"-- {header}. Contenido 100% original, validado automáticamente. Requiere migración 048.\nselect _acertlio_load_mock($mock${js}$mock$::jsonb);\n"
