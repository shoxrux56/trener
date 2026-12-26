"""Koala ovozlari: bir marta yoziladi, GitHub'da turadi (serverga yuk tushmaydi).
kv/<id>.mp3  - koalaning o'zbekcha gaplari: Gapiring modeli, erkak ovozi m1
gv_<til>/<id>.mp3 - darsdagi rus/ingliz gaplar: erkak ovozi (edge-tts). id = sha1(matn)[:12]"""
import asyncio, hashlib, json, os, re, subprocess, sys, time, urllib.request
import numpy as np

T0 = time.time()
sid = lambda t: hashlib.sha1(t.encode("utf-8")).hexdigest()[:12]


def mp3(src, dst, af):
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + src + ["-af", af, "-ac", "1", "-ar", "24000", "-b:a", "40k", dst], check=True)


def koala():
    import gapiring
    todo = [(t, m) for t, m in json.load(open("tools/koala_gap.json", encoding="utf-8")) if not os.path.exists("kv/%s.mp3" % sid(t))]
    print("koala:", len(todo), flush=True)
    if not todo:
        return
    os.makedirs("kv", exist_ok=True)
    model, sr = gapiring.Gapiring("edge", threads=2, normalize="conversational"), 24000
    for t, m in todo:
        try:
            try:
                parts = list(model.stream(t, voice="m1", role="assistant", manner=m))
            except ValueError:
                parts = list(model.stream(t, voice="m1", role="assistant", manner="warm"))
            a = np.concatenate([np.asarray(p, dtype=np.float32).reshape(-1) for p in parts])
            (np.clip(a, -1, 1) * 32767).astype("<i2").tofile("/tmp/a.raw")
            mp3(["-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "/tmp/a.raw"], "kv/%s.mp3" % sid(t), "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-15:TP=-1.5")
            print("  ok %.1fs %s" % (len(a) / sr, t), flush=True)
        except Exception as e:
            print("  XATO", t, type(e).__name__, str(e)[:200], flush=True)


async def gaplar(lang, url, voice):
    import edge_tts
    s = urllib.request.urlopen(url, timeout=120).read().decode("utf-8")
    D, _ = json.JSONDecoder().raw_decode(s[s.index("["):])
    d = "gv_" + lang
    os.makedirs(d, exist_ok=True)
    L = list(dict.fromkeys(i[1] for x in D for i in x["i"]))
    L = [t for t in L if not os.path.exists("%s/%s.mp3" % (d, sid(t)))]
    print(lang, len(L), flush=True)
    sem, ok = asyncio.Semaphore(8), [0, 0]

    async def one(t):
        async with sem:
            if time.time() - T0 > 2700:
                return
            for k in range(4):
                try:
                    b = b""
                    async for c in edge_tts.Communicate(t, voice, rate="-8%").stream():
                        if c["type"] == "audio":
                            b += c["data"]
                    if len(b) < 800:
                        raise RuntimeError("bo'sh")
                    f = "/tmp/%s_%s.mp3" % (lang, sid(t))
                    open(f, "wb").write(b)
                    await asyncio.to_thread(mp3, ["-i", f], "%s/%s.mp3" % (d, sid(t)), "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse")
                    os.remove(f)
                    ok[0] += 1
                    return
                except Exception as e:
                    await asyncio.sleep(1.5 + 2 * k)
                    err = e
            ok[1] += 1
            if ok[1] < 5:
                print("  xato", t[:40], str(err)[:120], flush=True)
    await asyncio.gather(*[one(t) for t in L])
    print(lang, "yozildi", ok, flush=True)


if sys.argv[1:] == ["koala"]:
    koala()
else:
    asyncio.run(gaplar("ru", "https://raw.githubusercontent.com/shoxrux56/trener/main/data.js", "ru-RU-DmitryNeural"))
    asyncio.run(gaplar("en", "https://raw.githubusercontent.com/shoxrux56/trening_ingilish/main/data.js", "en-US-AndrewNeural"))
