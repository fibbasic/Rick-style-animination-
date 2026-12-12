#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
VIDEO=08_midnight_sedan REMOTION_LOOK=full npx remotion render src/index.ts Video out/08_midnight_sedan_v1.mp4 --codec h264
python3 src/engine/tools/sheet.py out/08_midnight_sedan_v1.mp4 out/sheets_sedan_v1 0.5
ls -lh out/08_midnight_sedan_v1.mp4
