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

FUNC = {"ru": set("а но да и или не ни же бы ли то так вот это он она оно они ее его их ему ей им нас вас вам нам тоже уже еще только очень все весь вся свой мой моя твой наш ваш кто что где когда как почему потому чтобы если там тут здесь туда сюда для без из от до на в во с со к ко по о об за над под при про через между после перед у я ты мы вы ему себя нет".split()),
        "en": set("a an the and or but not no so if to of in on at by for from with as is am are was were be been i you he she it we they me him her us them my your his its our their this that these those there here do does did have has had will would can could may might shall should what who where when how why which very too also just only".split())}
CACHE = {}
FB = []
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
    unk = [t for t in tokens if t not in seen and stem(t, lang) not in stems and t not in FUNC[lang]]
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

def glossary(lang):
    g = {}
    for fn in sorted(glob.glob("src/glossary_%s*.txt" % lang)):
        for ln in open(fn, encoding="utf-8"):
            for p in ln.split(";"):
                if "=" in p:
                    k, v = p.split("=", 1); g[k.strip().lower().replace("ё", "е")] = v.strip()
    return g

def make(lang, lv, items):
    order, glob_g = ctx(lang); out, errs = [], []
    GL = glossary(lang)
    for it in items:
        day = it["day"]; tid = "%s-%s-%03d" % (lang, lv, day)
        text = " ".join(it["s"]); tk = toks(text)
        ratio, unk = known_ratio(lang, day, tk)
        words = {}
        for t in dict.fromkeys(tk):
            g = it["w"].get(t) or GL.get(t) or glob_g.get(t)
            if not g:
                st = stem(t, lang); cand = [k for k in glob_g if len(k) > 3 and len(os.path.commonprefix([k, t])) >= max(5, min(len(k), len(t)) - 2)]
                if len(cand) >= 1:
                    cand.sort(key=lambda k: abs(len(k) - len(t))); g = glob_g[cand[0]]; FB.append("%s~%s=%s" % (t, cand[0], g))
            if not g: errs.append("%s: lug'at yo'q: %s" % (tid, t))
            else: words[t] = g
        for k, v in it["w"].items(): words.setdefault(k, v)
        if len(it["q"]) != 8: errs.append("%s: savol soni %d (8 kerak)" % (tid, len(it["q"])))
        rnd = random.Random(tid); qs = []
        for q in it["q"]:
            if len(q) != 5 or len(set(q[1:])) != 4: errs.append("%s: savol xato: %s" % (tid, q[0][:30])); continue
            o = q[1:]; c = o[0]; rnd.shuffle(o); qs.append({"q": q[0], "o": o, "a": o.index(c)})
        if ratio < 0.69: errs.append("%s: o'tilgan so'z %.0f%% (<69) yangi: %s" % (tid, ratio * 100, ", ".join(unk[:15])))
        out.append({"id": tid, "lang": lang, "lv": lv, "day": day, "t": it.get("t", ""), "tu": it.get("tu", ""),
                    "s": it["s"], "w": words, "q": qs, "sec": LV_SEC[lv], "known": round(ratio, 2)})
    return out, errs

if __name__ == "__main__":
    allout, allerr = {}, []
    for p in [x for x in sorted(glob.glob("src/*.txt")) if "glossary" not in x]:
        lang, lv, items = parse(p); o, e = make(lang, lv, items); allout.setdefault(lang, []).extend(o); allerr += e
        print(os.path.basename(p), len(o), "ta matn,", len(e), "ta xato")
    for e in allerr: print("  !", e)
    if os.environ.get("FB"): print("FALLBACK:", "; ".join(FB))
    os.makedirs("out", exist_ok=True)
    for lg, arr in allout.items():
        arr.sort(key=lambda x: x["day"])
        json.dump({"v": 1, "items": arr}, open("out/reading_%s.json" % lg, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
