"""DSL compacto para escribir ejercicios de Práctica y convertirlos al JSON que usa la app.

Cada nivel es un módulo (a2.py, b1.py…) que define EX = [...] con llamadas a ex().
`python3 build.py` valida todo y genera el SQL de carga.
"""
import re
import unicodedata

DEFAULT_INSTR = {
    "choice": "Elige la opción correcta.",
    "tf": "Lee el texto y decide si cada frase es verdadera o falsa.",
    "bank": "Completa el texto con las palabras del banco. Sobran algunas.",
    "type": "Escribe la palabra que falta en cada hueco.",
    "type_hint": "Forma la palabra correcta a partir de la palabra en mayúsculas.",
    "pairs": "Une cada elemento de la izquierda con su pareja de la derecha.",
    "order": "Ordena las palabras para formar la frase correcta.",
    "error": "Cada frase tiene un error. Toca la palabra incorrecta.",
    "sort": "Clasifica cada elemento en su grupo.",
    "sequence": "Ordena las partes del texto.",
    "transform": "Completa la segunda frase para que signifique lo mismo, usando la palabra clave.",
}


def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48]


# ─── Constructores de contenido ───────────────────────────────────────

def C(items, passage=None):
    """items: (pregunta, correcta, 'distractor1|distractor2|…', por_qué opcional)"""
    out = []
    for it in items:
        q, ok, wrong = it[0], it[1], it[2]
        why = it[3] if len(it) > 3 else None
        opts = [ok] + [w.strip() for w in wrong.split("|")]
        d = {"q": q, "options": opts, "answer": 0}
        if why:
            d["why"] = why
        out.append(d)
    c = {"items": out}
    if passage:
        c["passage"] = passage.strip()
    return ("choice", c)


def TF(passage, items):
    """items: (afirmación, True/False, por_qué opcional)"""
    out = []
    for it in items:
        d = {"s": it[0], "answer": bool(it[1])}
        if len(it) > 2 and it[2]:
            d["why"] = it[2]
        out.append(d)
    return ("tf", {"passage": passage.strip(), "items": out})


def BANK(text, extras):
    """Texto con [palabra] en cada hueco. extras: 'w1|w2|…' (sobran)."""
    answers = []

    def rep(m):
        answers.append(m.group(1).strip())
        return f"[[{len(answers) - 1}]]"

    t = re.sub(r"\[([^\]]+)\]", rep, text.strip())
    return ("bank", {"text": t, "answers": answers, "extras": [e.strip() for e in extras.split("|")]})


def TYPE(text):
    """Texto con [resp|alternativa] y opcionalmente {BASE} justo detrás para formación de palabras."""
    answers, hints = [], []

    def rep(m):
        answers.append([a.strip() for a in m.group(1).split("|")])
        hints.append(m.group(2).strip() if m.group(2) else None)
        return f"[[{len(answers) - 1}]]"

    t = re.sub(r"\[([^\]]+)\](?:\{([^}]+)\})?", rep, text.strip())
    c = {"text": t, "answers": answers}
    if any(hints):
        c["hints"] = hints
    return ("type", c)


def PAIRS(pairs, left_label=None, right_label=None):
    c = {"left": [p[0] for p in pairs], "right": [p[1] for p in pairs]}
    if left_label:
        c["left_label"] = left_label
    if right_label:
        c["right_label"] = right_label
    return ("pairs", c)


def ORDER(sentences):
    """sentences: 'frase' o ('frase', 'pista') ; alternativas con ' || '."""
    items = []
    for s in sentences:
        hint = None
        if isinstance(s, tuple):
            s, hint = s
        main, *alts = [x.strip() for x in s.split("||")]
        d = {"words": main.split()}
        if alts:
            d["alt"] = alts
        if hint:
            d["hint"] = hint
        items.append(d)
    return ("order", {"items": items})


def ERR(sentences):
    """'She {don't>doesn't} like it. // explicación'  → la palabra entre llaves es el error."""
    items = []
    for s in sentences:
        why = None
        if " // " in s:
            s, why = s.split(" // ", 1)
        m = re.search(r"\{([^>]+)>([^}]+)\}", s)
        assert m, s
        placeholder = "\u0000"
        s2 = s[: m.start()] + placeholder + s[m.end():]
        tokens = s2.split()
        wrong = [i for i, t in enumerate(tokens) if placeholder in t]
        assert len(wrong) == 1, s
        w = wrong[0]
        tokens[w] = tokens[w].replace(placeholder, m.group(1))
        fix = tokens[w].replace(m.group(1), m.group(2))
        d = {"tokens": tokens, "wrong": w, "fix": fix}
        if why:
            d["why"] = why.strip()
        items.append(d)
    return ("error", {"items": items})


def SORT(groups):
    """groups: {'Categoría': ['a', 'b', …], …}"""
    cats = list(groups.keys())
    items = [{"text": t, "cat": ci} for ci, c in enumerate(cats) for t in groups[c]]
    return ("sort", {"categories": cats, "items": items})


def SEQ(parts, intro=None):
    c = {"parts": [p.strip() for p in parts]}
    if intro:
        c["intro"] = intro.strip()
    return ("sequence", c)


def TR(items):
    """items: (original, clave, inicio, final, 'resp1|resp2')"""
    return ("transform", {"items": [
        {"original": o, "key": k, "lead_in": a, "lead_out": b, "answers": [x.strip() for x in ans.split("|")]}
        for (o, k, a, b, ans) in items
    ]})


def ex(part, title, focus, built, instructions=None):
    fmt, content = built
    if instructions is None:
        key = "type_hint" if fmt == "type" and content.get("hints") else fmt
        instructions = DEFAULT_INSTR[key]
    return {"part_key": part, "title": title, "focus": focus, "format": fmt,
            "instructions": instructions, "content": content}


# ─── Validación ───────────────────────────────────────────────────────

def n_items(e):
    c, f = e["content"], e["format"]
    if f in ("choice", "tf", "order", "error", "transform"):
        return len(c["items"])
    if f in ("bank", "type"):
        return len(c["answers"])
    if f == "pairs":
        return len(c["left"])
    if f == "sort":
        return len(c["items"])
    if f == "sequence":
        return len(c["parts"])


def validate(level, exs, valid_parts):
    errs = []
    titles = set()
    for i, e in enumerate(exs):
        tag = f"{level} #{i + 1} {e['title']!r}"
        if e["part_key"] not in valid_parts:
            errs.append(f"{tag}: parte desconocida {e['part_key']}")
        if e["title"] in titles:
            errs.append(f"{tag}: título repetido")
        titles.add(e["title"])
        c, f = e["content"], e["format"]
        n = n_items(e)
        if n < 4:
            errs.append(f"{tag}: solo {n} elementos")
        if f == "choice":
            for it in c["items"]:
                low = [o.lower() for o in it["options"]]
                if len(set(low)) != len(low):
                    errs.append(f"{tag}: opciones repetidas en {it['q'][:40]}")
                if len(it["options"]) < 2:
                    errs.append(f"{tag}: pocas opciones")
        if f == "bank":
            low = [a.lower() for a in c["answers"]]
            for x in c["extras"]:
                if x.lower() in low:
                    errs.append(f"{tag}: distractor '{x}' es también respuesta")
            if len(c["extras"]) < 1:
                errs.append(f"{tag}: banco sin distractores")
        if f == "pairs":
            if len(set(c["left"])) != len(c["left"]) or len(set(c["right"])) != len(c["right"]):
                errs.append(f"{tag}: parejas repetidas")
        if f == "order":
            for it in c["items"]:
                if len(it["words"]) < 3:
                    errs.append(f"{tag}: frase demasiado corta")
        if f == "sequence" and len(set(c["parts"])) != len(c["parts"]):
            errs.append(f"{tag}: partes repetidas")
        if f == "sort":
            texts = [x["text"].lower() for x in c["items"]]
            if len(set(texts)) != len(texts):
                errs.append(f"{tag}: elementos repetidos")
        if f == "transform":
            for it in c["items"]:
                for a in it["answers"]:
                    words = [w.replace("n't", "") for w in a.lower().split()]
                    if it["key"].lower() not in words and it["key"].lower() + "n" not in words:
                        errs.append(f"{tag}: '{a}' no contiene la palabra clave {it['key']}")
    return errs


def finalize(level, exs):
    out = []
    for i, e in enumerate(exs):
        d = dict(e)
        d["level"] = level
        d["position"] = i + 1
        d["slug"] = f"{level.lower()}-{i + 1:02d}-{slugify(e['title'])}"
        out.append(d)
    return out
