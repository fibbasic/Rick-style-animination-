#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
VIDEO=09_yellow_light REMOTION_LOOK=full npx remotion render src/index.ts Video out/09_yellow_light_v1.mp4 --codec h264
python3 src/engine/tools/sheet.py out/09_yellow_light_v1.mp4 out/sheets_yellow_v1 0.5
ls -lh out/09_yellow_light_v1.mp4
