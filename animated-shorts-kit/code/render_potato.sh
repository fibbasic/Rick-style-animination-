#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
VIDEO=04_potato_chip REMOTION_LOOK=full npx remotion render src/index.ts Video out/04_potato_chip_v1.mp4 --codec h264
python3 src/engine/tools/sheet.py out/04_potato_chip_v1.mp4 out/sheets_potato_v1 0.5
ls -lh out/04_potato_chip_v1.mp4
