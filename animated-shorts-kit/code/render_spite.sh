#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
VIDEO=05_spite_house REMOTION_LOOK=full npx remotion render src/index.ts Video out/05_spite_house_v1.mp4 --codec h264
python3 src/engine/tools/sheet.py out/05_spite_house_v1.mp4 out/sheets_spite_v1 0.5
ls -lh out/05_spite_house_v1.mp4
