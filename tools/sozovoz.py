"""So'z darsi va koala ovozlari: bir marta yoziladi, GitHub'da turadi (serverga yuk tushmaydi).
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


def uz_model():
    import gapiring
    m = gapiring.Gapiring("edge", threads=4, normalize="conversational")
    return lambda t: (np.concatenate([np.asarray(p, dtype=np.float32).reshape(-1) for p in m.stream(t, voice="m1", role="assistant", manner="calm")]), 24000)


def sozlar(lg):      # sz/<so'z id>.<til>.mp3
    k = {"ru": 1, "uz": 2, "en": 3}[lg]
    os.makedirs("sz", exist_ok=True)
    L = [(w[0], w[k]) for w in json.load(open("tools/soz_royxat.json", encoding="utf-8")) if w[k] and not os.path.exists("sz/%s.%s.mp3" % (w[0], lg))]
    print(lg, len(L), flush=True)
    say, bad = {"ru": ru_model, "uz": uz_model, "en": en_model}[lg](), 0
    for i, t in L:
        try:
            a, sr = say(t[0].upper() + t[1:] + ".")
            a = np.asarray(a, dtype=np.float32).reshape(-1)
            (np.clip(a, -1, 1) * 32767).astype("<i2").tofile("/tmp/g.raw")
            mp3(["-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "/tmp/g.raw"], "sz/%s.%s.mp3" % (i, lg), "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,adelay=60,apad=pad_dur=0.1,dynaudnorm=p=0.9:m=8")
        except Exception as e:
            bad += 1
            print("  XATO", i, t, repr(e)[:150], flush=True)
    print(lg, "xato", bad, flush=True)


sozlar(sys.argv[1])
