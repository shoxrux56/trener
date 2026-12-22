import json, re, sys, random, glob, os
from vocab import build, toks, ROOT, REPO
LV_SEC = {"A1": 150, "A2": 180, "B1": 210, "B2": 240, "C1": 270}

def stem(w, lang):
    if lang == "ru":
        return w[:4] if len(w) >= 5 else w
    for suf in ("ing", "ed", "es", "s", "ly"):
        if w.endswith(suf) and len(w) - len(suf) >= 3:
            return w[:-len(suf)]
    return w

CACHE = {}
def ctx(lang):
    if lang not in CACHE:
        D, order, _, _ = build(lang)
        glob_g = {}
        for _, _, seen in order:
            for k, v in seen.items():
                if v and k not in glob_g: glob_g[k] = v
        CACHE[lang] = (order, glob_g)
    return CACHE[lang]

def known_ratio(lang, day, tokens):
    order, _ = ctx(lang)
    seen = order[min(day, len(order)) - 1][2]
    stems = {stem(k, lang) for k in seen}
    unk = [t for t in tokens if t not in seen and stem(t, lang) not in stems]
    return 1 - len(unk) / max(1, len(tokens)), unk

def parse(path):
    base = os.path.basename(path)[:-4]; lang, lv = base.split("_")
    items, cur = [], None
    for ln in open(path, encoding="utf-8"):
        ln = ln.rstrip("\n")
        if not ln.strip(): continue
        if ln.startswith("==="):
            cur = {"day": int(ln[3:].strip()), "s": [], "w": {}, "q": []}; items.append(cur)
        elif ln.startswith("T:"):
            a = ln[2:].split("|"); cur["t"] = a[0].strip(); cur["tu"] = a[1].strip() if len(a) > 1 else ""
        elif ln.startswith("S:"): cur["s"].append(ln[2:].strip())
        elif ln.startswith("W:"):
            for p in ln[2:].split(";"):
                if "=" in p:
                    k, v = p.split("=", 1); cur["w"][k.strip().lower().replace("ё", "е")] = v.strip()
        elif ln.startswith("Q:"):
            a = [x.strip() for x in ln[2:].split("|")]; cur["q"].append(a)
    return lang, lv, items

def make(lang, lv, items):
    order, glob_g = ctx(lang); out, errs = [], []
    for it in items:
        day = it["day"]; tid = "%s-%s-%03d" % (lang, lv, day)
        text = " ".join(it["s"]); tk = toks(text)
        ratio, unk = known_ratio(lang, day, tk)
        words = {}
        for t in dict.fromkeys(tk):
            g = it["w"].get(t) or glob_g.get(t)
            if not g: errs.append("%s: lug'at yo'q: %s" % (tid, t))
            else: words[t] = g
        for k, v in it["w"].items(): words.setdefault(k, v)
        if len(it["q"]) != 8: errs.append("%s: savol soni %d (8 kerak)" % (tid, len(it["q"])))
        rnd = random.Random(tid); qs = []
        for q in it["q"]:
            if len(q) != 5 or len(set(q[1:])) != 4: errs.append("%s: savol xato: %s" % (tid, q[0][:30])); continue
            o = q[1:]; c = o[0]; rnd.shuffle(o); qs.append({"q": q[0], "o": o, "a": o.index(c)})
        if ratio < 0.85: errs.append("%s: o'tilgan so'z %.0f%% (<85) yangi: %s" % (tid, ratio * 100, ", ".join(unk[:15])))
        out.append({"id": tid, "lang": lang, "lv": lv, "day": day, "t": it.get("t", ""), "tu": it.get("tu", ""),
                    "s": it["s"], "w": words, "q": qs, "sec": LV_SEC[lv], "known": round(ratio, 2)})
    return out, errs

if __name__ == "__main__":
    allout, allerr = {}, []
    for p in sorted(glob.glob("src/*.txt")):
        lang, lv, items = parse(p); o, e = make(lang, lv, items); allout.setdefault(lang, []).extend(o); allerr += e
        print(os.path.basename(p), len(o), "ta matn,", len(e), "ta xato")
    for e in allerr: print("  !", e)
    os.makedirs("out", exist_ok=True)
    for lg, arr in allout.items():
        arr.sort(key=lambda x: x["day"])
        json.dump({"v": 1, "items": arr}, open("out/reading_%s.json" % lg, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
