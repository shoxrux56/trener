#!/bin/bash
# ishlatish: bash publish.sh "xabar"   (tayyor matnlar JSON ga yig'iladi va ikkala repoga yuklanadi; main ga tegmaydi)
set -e
cd /home/claude/reading_src
python3 build.py
MSG="${1:-Reading matnlari}"
TRL="Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01ARWMR5RvJfGYnjJ7xP7DR6"
mkdir -p /home/claude/trener/tools/reading
cp build.py vocab.py publish.sh PROGRESS.md /home/claude/trener/tools/reading/ 2>/dev/null || true
rm -rf /home/claude/trener/tools/reading/src && cp -r src /home/claude/trener/tools/reading/src
if [ -f out/reading_ru.json ]; then cp out/reading_ru.json /home/claude/trener/reading.json; fi
cd /home/claude/trener && [ "$(git branch --show-current)" = "ertak" ]
git add reading.json tools/reading && git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$MSG

$TRL" || true
git -c push.negotiate=true push -q origin ertak 2>&1 | tail -1
if [ -f /home/claude/reading_src/out/reading_en.json ]; then
  cd /home/claude/trening_ingilish && [ "$(git branch --show-current)" = "audio-tez" ]
  cp /home/claude/reading_src/out/reading_en.json reading.json
  git add reading.json && git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$MSG

$TRL" || true
  git -c push.negotiate=true push -q origin audio-tez 2>&1 | tail -1
fi
echo OK
