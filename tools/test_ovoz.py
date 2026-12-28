"""15 savollik daraja testi ovozlari (kt/<sha1[:12]>.mp3). Funksiyalar sekin.py dan olinadi. python test_ovoz.py uz|ru|en"""
import json, sys
s = open("tools/sekin.py", encoding="utf-8").read().split("ish, lg = sys.argv")[0]
s = s.replace("tools/koala_gap.json", "/tmp/kg.json").replace('"kv2', '"kt')
exec(s)
T, lg = json.load(open("tools/test_gap.json", encoding="utf-8")), sys.argv[1]
if lg == "uz":
    L = [[t, "cheerful" if t.endswith("!") else "warm"] for t in T["uz"] if not os.path.exists("kt/%s.mp3" % sid(t))]
    json.dump(L, open("/tmp/kg.json", "w", encoding="utf-8"), ensure_ascii=False)
    if L:
        koala()
else:
    ketma([(sid(t), t) for t in T[lg]], "kt", {"ru": ru_model, "en": en_model}[lg]())
