"""Sekin va oxirigacha aytilgan ovozlar (egasi, 27-dekabr: "tez va robotcha, oxirigacha aytmayapti"). Bir marta yoziladi.
kv2/ koala gaplari (Gapiring large, sekin; bir necha urinishdan eng to'liq va tinigi olinadi), gs_ru/ gs_en/ dars gaplari, so/ so'z darsi."""
import difflib, hashlib, json, os, re, subprocess, sys, time, urllib.request
import numpy as np

T0 = time.time()
sid = lambda t: hashlib.sha1(t.encode("utf-8")).hexdigest()[:12]
oddiy = lambda t: re.sub(r"[^a-z]", "", t.lower().replace("\u2018", "").replace("sh", "s").replace("ch", "c"))


def ru_model():
    import torch
    from num2words import num2words
    torch.set_num_threads(4)
    subprocess.run(["curl", "-fsSL", "--retry", "5", "-o", "/tmp/ru.pt", "https://models.silero.ai/models/tts/ru/v5_ru.pt"], check=True)
    m = torch.package.PackageImporter("/tmp/ru.pt").load_pickle("tts_models", "model")
    m.to(torch.device("cpu"))

    def say(t):
        t = re.sub(r"\d+", lambda q: num2words(int(q.group()), lang="ru"), t)
        t = re.sub(r"[^\u0400-\u04FF\s.,!?;:\-\u2014\u2026]", " ", t)
        t = re.sub(r"\s+", " ", t).strip()
        return m.apply_tts(ssml_text='<speak><prosody rate="slow">%s</prosody></speak>' % t, speaker="eugene", sample_rate=24000, put_accent=True, put_yo=True).numpy(), 24000
    return say


def en_model():
    from kokoro_onnx import Kokoro
    R = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
    for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
        urllib.request.urlretrieve(R + f, "/tmp/" + f)
    k = Kokoro("/tmp/kokoro-v1.0.onnx", "/tmp/voices-v1.0.bin")
    return lambda t: k.create(t, voice="am_michael", speed=0.76, lang="en-us")


def yoz(a, sr, dst, tempo=1.0, I=-16):      # chetidagi jimlik olinadi, lekin so'z dumi KESILMAYDI: oxirida 0.25 s zaxira
    a = np.asarray(a, dtype=np.float32).reshape(-1)
    p = np.abs(a).max()
    if len(a) < sr * .15 or p < .01:
        raise RuntimeError("bo'sh")
    w = np.where(np.abs(a) > p * .004)[0]
    a = a[max(0, w[0] - int(sr * .04)):min(len(a), w[-1] + int(sr * .15))].copy()
    n = int(sr * .02)
    a[-n:] *= np.linspace(1, 0, n)
    a = np.concatenate([a, np.zeros(int(sr * .25), np.float32)])
    (np.clip(a / p * .9, -1, 1) * 32767).astype("<i2").tofile("/tmp/g.raw")
    af = ("atempo=%.3f," % tempo if tempo < .995 else "") + "loudnorm=I=%d:TP=-1.5" % I
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "/tmp/g.raw", "-af", af, "-ac", "1", "-ar", "24000", "-b:a", "48k", dst], check=True)


def dum(a, sr=24000):      # oxirgi 40 ms qanchalik baland: baland bo'lsa so'z kesilgan
    p = np.abs(a).max() + 1e-9
    return float(np.sqrt((a[-int(sr * .04):] ** 2).mean()) / p)


def nutq(a, sr=24000):
    w = np.where(np.abs(a) > np.abs(a).max() * .02)[0]
    return (w[-1] - w[0]) / sr


def uz(model, t, manner, seed):
    try:
        x = list(model.stream(t, voice="m1", role="assistant", manner=manner, seed=seed, pace="slow"))
    except ValueError:
        x = list(model.stream(t, voice="m1", role="assistant", manner="warm", seed=seed, pace="slow"))
    return np.concatenate([np.asarray(p, dtype=np.float32).reshape(-1) for p in x])


def koala():
    import gapiring
    from faster_whisper import WhisperModel
    m = gapiring.Gapiring("large", threads=4)
    W = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
    os.makedirs("kv2", exist_ok=True)
    H = {}
    for t, mn in json.load(open("tools/koala_gap.json", encoding="utf-8")):
        best = None
        for seed in range(5):
            a = uz(m, t, {"empathetic": "warm", "serious": "neutral"}.get(mn, mn), seed)
            a16 = np.interp(np.arange(0, len(a), 1.5), np.arange(len(a)), a).astype(np.float32)
            h = " ".join(q.text for q in W.transcribe(np.concatenate([a16, np.zeros(8000, np.float32)]), language="uz", beam_size=1, condition_on_previous_text=False)[0])
            sim, d, r = difflib.SequenceMatcher(None, oddiy(t), oddiy(h)).ratio(), dum(a), len(t) / nutq(a)
            ball = sim - 4 * max(0, d - .02) - .03 * max(0, r - 14)
            if best is None or ball > best[0]:
                best = (ball, a, sim, d, r, seed, h)
            if sim > .88 and d < .02 and r < 15:
                break
        _, a, sim, d, r, seed, h = best
        yoz(a, 24000, "kv2/%s.mp3" % sid(t), max(.86, min(1, 13.5 / r)), -15)
        H[t] = [round(sim, 2), round(d, 3), round(r, 1), seed, h.strip()]
        print("%.2f %.3f %.1f %d %s | %s" % (sim, d, r, seed, t, h), flush=True)
    json.dump(H, open("kv2/hisobot.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)


def ketma(L, d, say):
    os.makedirs(d, exist_ok=True)
    L = [x for x in L if not os.path.exists("%s/%s.mp3" % (d, x[0]))]
    bad = []
    print(d, len(L), flush=True)
    for n, (i, t) in enumerate(L):
        try:
            a, sr = say(t)
            yoz(a, sr, "%s/%s.mp3" % (d, i))
        except Exception as e:
            bad.append([t, repr(e)[:200]])
        if n == 20 and len(bad) > 10:
            raise SystemExit(str(bad[:3]))
        if n % 300 == 0:
            print(d, n, "%.0fs" % (time.time() - T0), flush=True)
    print(d, "xato", len(bad), bad[:20], flush=True)


def uz_say():
    import gapiring
    m = gapiring.Gapiring("large", threads=4)

    def say(t):
        best = None
        for s in range(3):
            a = uz(m, t, "calm", s)
            if best is None or dum(a) < dum(best):
                best = a
            if dum(best) < .02:
                break
        return best, 24000
    return say


ish, lg = sys.argv[1], sys.argv[2]
try:
    if ish == "koala":
        koala()
    elif ish == "gap":
        s = urllib.request.urlopen("https://raw.githubusercontent.com/shoxrux56/%s/main/data.js" % {"ru": "trener", "en": "trening_ingilish"}[lg], timeout=120).read().decode("utf-8")
        D, _ = json.JSONDecoder().raw_decode(s[s.index("["):])
        ketma([(sid(t), t) for t in dict.fromkeys(i[1] for x in D for i in x["i"])], "gs_" + lg, {"ru": ru_model, "en": en_model}[lg]())
    else:
        k = {"ru": 1, "uz": 2, "en": 3}[lg]
        L = [("%s.%s" % (w[0], lg), w[k][0].upper() + w[k][1:] + ".") for w in json.load(open("tools/soz_royxat.json", encoding="utf-8")) if w[k]]
        ketma(L, "so", {"ru": ru_model, "uz": uz_say, "en": en_model}[lg]())
except BaseException:
    import traceback
    os.makedirs("xato", exist_ok=True)
    open("xato/%s_%s.txt" % (ish, lg), "w").write(traceback.format_exc()[-3000:])
    raise
