#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
VIDEO=07_shopping_cart REMOTION_LOOK=full npx remotion render src/index.ts Video out/07_shopping_cart_v1.mp4 --codec h264
python3 src/engine/tools/sheet.py out/07_shopping_cart_v1.mp4 out/sheets_cart_v1 0.5
ls -lh out/07_shopping_cart_v1.mp4
