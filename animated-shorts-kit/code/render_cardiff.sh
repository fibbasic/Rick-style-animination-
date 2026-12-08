#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
VIDEO=02_cardiff_giant REMOTION_LOOK=full npx remotion render src/index.ts Video out/02_cardiff_giant_v1.mp4 --codec h264
python3 src/engine/tools/sheet.py out/02_cardiff_giant_v1.mp4 out/sheets_v1 0.5
ls -lh out/02_cardiff_giant_v1.mp4
