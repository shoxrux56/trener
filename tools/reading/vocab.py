import json, re, sys
ROOT = "/home/claude"
REPO = {"ru": "trener", "en": "trening_ingilish"}
TOK = re.compile(r"[A-Za-zА-Яа-яЁё]+(?:[-'’][A-Za-zА-Яа-яЁё]+)*")

def toks(s):
    return [t.lower().replace("ё", "е").replace("’", "'") for t in TOK.findall(s)]

def load(lang):
    r = f"{ROOT}/{REPO[lang]}"
    s = open(r + "/data.js", encoding="utf-8").read()
    D = json.loads(s[s.index("["):s.rindex("]") + 1])
    Z = json.load(open(r + "/suz.json", encoding="utf-8"))
    return D, Z

def build(lang):
    """kun -> shu kungacha o'tilgan so'zlar {so'z: gloss}; moslik darajasi."""
    D, Z = load(lang)
    seen, order, ok, tot = {}, [], 0, 0
    for day in D:
        for it in day["i"]:
            sid, txt = str(it[0]), it[1]
            tk = toks(txt); g = Z.get(sid)
            tot += 1
            if g and len(g) == len(tk):
                ok += 1
                for a, b in zip(tk, g):
                    seen.setdefault(a, b)
            else:
                for a in tk:
                    seen.setdefault(a, None)
        order.append((day["d"], day["lv"], dict(seen)))
    return D, order, ok, tot

if __name__ == "__main__":
    for lg in ("ru", "en"):
        D, order, ok, tot = build(lg)
        print(lg, "gap:", tot, "so'zma-so'z mos:", ok, "so'zlar:", len(order[-1][2]), "glossli:", sum(1 for v in order[-1][2].values() if v))
        for d in (7, 42, 45, 90, 300):
            if d <= len(order): print(" kun", d, "so'z:", len(order[d - 1][2]))
