#!/usr/bin/env bash
# Restores the Kaplan Comprehensive (K2) dev tools into the fixed paths the scripts expect.
# Expects the site repo at /home/claude/k2 (main) and this branch checked out somewhere. Usage: bash restore.sh
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"; H=/home/claude
[ -d "$H/k2/.git" ] || git clone https://github.com/isaymotion/K2.git "$H/k2"
mkdir -p "$H/k2tools/tools" "$H/k2updwork" "$H/k2work" "$H/k2src" "$H/k2icons" "$H/tools"
cp -r "$SRC/k2tools/." "$H/k2tools/"   # the whole tool tree as it stood on January 2, 2027 (the older tools/ folder is kept only for history)
cp "$SRC/k2tools/tools/overlap.py" "$H/tools/overlap.py"   # the shared spec names /home/claude/tools/overlap.py
cp -r "$SRC/updwork/." "$H/k2updwork/"
cp -r "$SRC/work/." "$H/k2work/"
cp -r "$SRC/icons-src/." "$H/k2icons/"
echo "Restored: $H/k2tools, $H/k2updwork, $H/k2work ($(ls "$SRC/work" | wc -l) folders). Book text (k2src, k2work/*/src) is never stored here: re-extract from the PDF."
