"""Koala ovozlari: bir marta yoziladi, GitHub'da turadi (serverga yuk tushmaydi).
kv/<id>.mp3  - koalaning o'zbekcha gaplari: Gapiring modeli, erkak ovozi m1
gv_<til>/<id>.mp3 - darsdagi rus/ingliz gaplar: ochiq modellar, erkak ovozi (Silero eugene, Kokoro am_michael). id = sha1(matn)[:12]"""
import hashlib, json, os, re, subprocess, sys, time, urllib.request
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
        return m.apply_tts(text=re.sub(r"\s+", " ", t).strip(), speaker="eugene", sample_rate=24000, put_accent=True, put_yo=True).numpy(), 24000
    return say


def en_model():
    from kokoro_onnx import Kokoro
    R = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
    for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
        urllib.request.urlretrieve(R + f, "/tmp/" + f)
    k = Kokoro("/tmp/kokoro-v1.0.onnx", "/tmp/voices-v1.0.bin")
    return lambda t: k.create(t, voice="am_michael", speed=0.88, lang="en-us")


def gaplar(lang):
    url = "https://raw.githubusercontent.com/shoxrux56/%s/main/data.js" % {"ru": "trener", "en": "trening_ingilish"}[lang]
    s = urllib.request.urlopen(url, timeout=120).read().decode("utf-8")
    D, _ = json.JSONDecoder().raw_decode(s[s.index("["):])
    d = "gv_" + lang
    os.makedirs(d, exist_ok=True)
    mark = d + "/model.txt"
    name = {"ru": "silero v5_ru eugene", "en": "kokoro v1.0 am_michael"}[lang]
    if not os.path.exists(mark) or open(mark).read().strip() != name:      # ovoz almashdi: hammasi bir xil ovozda bo'lsin
        for f in os.listdir(d):
            os.remove(os.path.join(d, f))
        open(mark, "w").write(name + "\n")
    L = [t for t in dict.fromkeys(i[1] for x in D for i in x["i"]) if not os.path.exists("%s/%s.mp3" % (d, sid(t)))]
    say, ok, bad = (ru_model if lang == "ru" else en_model)(), 0, 0
    print(lang, len(L), "model %.0fs" % (time.time() - T0), flush=True)
    for t in L:
        if time.time() - T0 > 18000:
            break
        try:
            a, sr = say(t)
            a = np.asarray(a, dtype=np.float32).reshape(-1)
            if len(a) < sr * .2:
                raise RuntimeError("qisqa")
            (np.clip(a, -1, 1) * 32767).astype("<i2").tofile("/tmp/g.raw")
            mp3(["-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "/tmp/g.raw"], "%s/%s.mp3" % (d, sid(t)), "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-1.5")
            ok += 1
            if ok % 300 == 0:
                print(lang, ok, "%.0fs" % (time.time() - T0), flush=True)
        except Exception as e:
            bad += 1
            if bad < 15:
                print("  XATO", t[:60], repr(e)[:150], flush=True)
    if os.path.exists(d + "/xato.txt"):
        os.remove(d + "/xato.txt")
    print(lang, "yozildi", ok, "xato", bad, flush=True)


try:
    koala() if sys.argv[1] == "koala" else gaplar(sys.argv[1])
except Exception:
    import traceback
    os.makedirs("gv_" + sys.argv[1], exist_ok=True)
    open("gv_%s/xato.txt" % sys.argv[1], "w").write(traceback.format_exc()[-3000:])      # sababi repoda ko'rinsin
    raise
