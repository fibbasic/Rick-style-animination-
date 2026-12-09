#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
VIDEO=03_strowger_switch REMOTION_LOOK=full npx remotion render src/index.ts Video out/03_strowger_switch_v1.mp4 --codec h264
python3 src/engine/tools/sheet.py out/03_strowger_switch_v1.mp4 out/sheets_strowger_v1 0.5
ls -lh out/03_strowger_switch_v1.mp4
