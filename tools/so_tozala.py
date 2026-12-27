"""so/*.uz.mp3 tayyor bo'lgach: model so'zdan keyin qo'shib yuborgan ortiqcha tovushlarni kesadi (bir marta)."""
import json, os, re, subprocess, time
import numpy as np

SR = 24000
W = {w[0]: w[2] for w in json.load(open("tools/soz_royxat.json", encoding="utf-8")) if w[2]}
for _ in range(270):
    subprocess.run(["git", "pull", "-q", "--rebase", "origin", "ertak"])
    if sum(f.endswith(".uz.mp3") for f in os.listdir("so")) > 1000:
        break
    time.sleep(60)
else:
    raise SystemExit("so/*.uz.mp3 chiqmadi")
n, R = 480, []
for i, t in W.items():
    f = "so/%s.uz.mp3" % i
    if not os.path.exists(f):
        continue
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32)
    e, S = np.sqrt((a[:len(a) // n * n].reshape(-1, n) ** 2).mean(1)), []
    for k in np.where(e > e.max() * .04)[0]:
        if S and k - S[-1][1] <= 16:
            S[-1][1] = k
        else:
            S.append([k, k])
    q = len([x for x in re.split(r"[.,!?]+", t) if x.strip()])
    if len(S) > q:
        a = a[:int((S[q - 1][1] + 7) * n)].copy()
        a[-n * 4:] *= np.linspace(1, 0, n * 4)
        a = np.concatenate([a, np.zeros(SR // 5, np.float32)])
        a.astype("<f4").tofile("/tmp/x.raw")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "/tmp/x.raw", "-b:a", "48k", f], check=True)
        R.append(t)
print(len(R), R)
json.dump(R, open("so/tozalandi.json", "w", encoding="utf-8"), ensure_ascii=False)
