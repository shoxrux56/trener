"""Dars gaplari tabiiy ovozda (egasi, 29-dekabr: "gapning ovozi yoqmayapti, tez, sekini xunuk"). Bir marta yoziladi, bor fayl qayta yozilmaydi.
ta_ru/ ta_en/<sha1[:12]>.mp3 va ta_<til>.json: {id: [[so'z boshi ms, uzunligi ms], ...]} (so'z bosilganda gap ichidan o'sha bo'lak chalinadi)."""
import asyncio, glob, hashlib, json, os, re, sys, time, urllib.request
try:
    import edge_tts
except ImportError:
    edge_tts = None      # «jam» rejimiga kerak emas

lg = sys.argv[1]
BO, NB = (sys.argv[2], 1) if sys.argv[2:] == ["jam"] else (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)      # nechanchi bo'lak, jami bo'lak
T0 = time.time()
OV = {"ru": ("ru-RU-DmitryNeural", "-16%"), "en": ("en-US-AndrewNeural", "-36%")}[lg]
VER = {"ru": 1, "en": 2}[lg]      # tezlik yoki ovoz o'zgarsa oshiriladi: hammasi qayta yoziladi
sid = lambda t: hashlib.sha1(t.encode("utf-8")).hexdigest()[:12]
D, J = "ta_" + lg, "ta_%s.json" % lg
norm = lambda w: re.sub(r"[^\w]", "", w.lower().replace("ё", "е"))
bad, qayta = [], False


async def yoz(t, dst, ovoz=OV[0], tezlik=OV[1]):
    for k in range(6):
        try:
            b, W = b"", []
            async for c in edge_tts.Communicate(t, ovoz, rate=tezlik, boundary="WordBoundary").stream():
                if c["type"] == "audio":
                    b += c["data"]
                elif c["type"] == "WordBoundary":
                    W.append((c["text"], c["offset"] // 10000, c["duration"] // 10000))
            if len(b) < 1500:
                raise RuntimeError("bo'sh")
            if os.path.exists(dst) and not qayta:      # ovozi bor: faqat so'z vaqtlari kerak
                return moslash(t, W)
            tmp = dst + ".tmp"
            open(tmp, "wb").write(b)
            p = await asyncio.create_subprocess_exec("ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", "loudnorm=I=-16:TP=-1.5", "-ac", "1", "-ar", "24000", "-b:a", "40k", "-f", "mp3", dst)
            if await p.wait():
                raise RuntimeError("ffmpeg")
            os.remove(tmp)
            return moslash(t, W)
        except Exception as e:
            err = e
            await asyncio.sleep(2 + 4 * k)
    bad.append([t, repr(err)[:120]])


def moslash(t, W):
    """Ovoz so'zlarini matndagi bo'shliq bilan ajratilgan so'zlarga moslaydi; mos kelmasa None (sayt taxminiy hisoblaydi)."""
    out, i = [], 0
    for w in t.split():
        n = norm(w)
        if not n:
            out.append([W[i - 1][1] + W[i - 1][2], 0] if i else [0, 0])
            continue
        g, a, z = "", None, 0
        while i < len(W) and len(g) < len(n):
            g += norm(W[i][0])
            a = W[i][1] if a is None else a
            z = W[i][1] + W[i][2]
            i += 1
        if g != n:
            return None
        out.append([a, z - a])
    return out if i == len(W) else None


async def main():
    global qayta
    os.makedirs(D, exist_ok=True)
    s = urllib.request.urlopen("https://raw.githubusercontent.com/shoxrux56/%s/main/data.js" % {"ru": "trener", "en": "trening_ingilish"}[lg], timeout=120).read().decode("utf-8")
    X, _ = json.JSONDecoder().raw_decode(s[s.index("["):])
    H0 = json.load(open(J)) if os.path.exists(J) else {}
    qayta = H0.get("_v", 1) != VER
    if qayta:
        H0 = {}
    H, P = {}, "%s_b%d.json" % (D, BO)
    L = [t for t in list(dict.fromkeys(i[1] for x in X for i in x["i"]))[BO::NB] if sid(t) not in H0 or not os.path.exists("%s/%s.mp3" % (D, sid(t)))]
    print(D, len(L), flush=True)
    os.makedirs("namuna", exist_ok=True)
    for v in {"ru": ("ru-RU-DmitryNeural", "ru-RU-SvetlanaNeural"), "en": ("en-US-AndrewNeural", "en-US-AvaNeural")}[lg]:
        await yoz({"ru": "Извините, я опоздал. Где находится вокзал?", "en": "Sorry, I'm late. Where is the train station?"}[lg], "namuna/%s.mp3" % v, v)
    q, n = asyncio.Semaphore(6), 0

    async def bir(t):
        nonlocal n
        async with q:
            if time.time() - T0 > 150 * 60:      # vaqt chegarasidan oldin o'zi to'xtaydi, qolgani keyingi safar
                return
            w = await yoz(t, "%s/%s.mp3" % (D, sid(t)))
            if w:
                H[sid(t)] = w
            n += 1
            if n % 50 == 0:
                json.dump(H, open(P, "w"), separators=(",", ":"))
                print(n, len(bad), flush=True)
    await asyncio.gather(*(bir(t) for t in L))
    json.dump(H, open(P, "w"), separators=(",", ":"))
    print("tayyor", n, "vaqti bor", len(H), "xato", len(bad), bad[:10], flush=True)
    if len(bad) > 30:
        os.makedirs("xato", exist_ok=True)
        json.dump(bad, open("xato/tabiiy_%s.json" % lg, "w"), ensure_ascii=False)

if BO == "jam":      # bo'laklar bitta faylga yig'iladi
    H = json.load(open(J)) if os.path.exists(J) else {}
    if H.get("_v", 1) != VER:
        H = {}
    H["_v"] = VER
    for f in glob.glob(D + "_b*.json"):
        H.update(json.load(open(f)))
        os.remove(f)
    json.dump(H, open(J, "w"), separators=(",", ":"), sort_keys=True)
    print(J, len(H))
else:
    asyncio.run(main())
