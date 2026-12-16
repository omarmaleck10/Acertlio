import hashlib, importlib, sys
def md5(s): return hashlib.md5(s.encode()).hexdigest()[:10]
CTX = ["notice_text","base_word","key_word","lead_in","lead_out","original_sentence"]
def fp(doc):
    out = []
    for p in doc["parts"]:
        st = p["settings"]
        mo = ";".join(o["letter"]+":"+o["text"] for o in st.get("matching_options", [])) or ""
        ph = md5(p["title"]+p["instructions"]+st.get("base_text","")+st.get("reading_text","")+mo)
        qs = "#".join(
            f"{q['number']}|{q['stem']}|{q['correct'] or ''}|" + ";".join(o['letter']+':'+o['text'] for o in q.get('options', []))
            + "|" + "".join(str(q.get("context", {}).get(k, "")) for k in CTX)
            for q in p["questions"])
        out.append(f"{p['part_number']}:{ph}:{md5(qs)}")
    return " ".join(out)
for n in sys.argv[1:]:
    print(n, fp(importlib.import_module(n).DOC))
