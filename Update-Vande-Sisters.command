#!/bin/bash
set -e

REPO_RAW="https://raw.githubusercontent.com/nirmitbansal/Vande-Sisters-Extension/main"
TARGET_DIR="$HOME/Documents/Vande-Sisters"
TEMP_DIR="$TARGET_DIR/.update_tmp"
FILES=("manifest.json" "background.js" "popup.html" "popup.js" "content.js" "icon.png")

echo "=================================================="
echo "       Vande Sisters - 1-Click Updater (Mac)"
echo "=================================================="
echo ""

mkdir -p "$TARGET_DIR"
rm -rf "$TEMP_DIR"
mkdir -p "$TEMP_DIR"

for F in "${FILES[@]}"; do
  echo "Downloading $F..."
  if ! curl -fsSL -H "Cache-Control: no-cache" "$REPO_RAW/$F?t=$RANDOM" -o "$TEMP_DIR/$F"; then
    echo ""
    echo "[ERROR] Could not download $F."
    echo "Your existing Vande Sisters files were NOT changed."
    echo "Check your internet connection and try again."
    rm -rf "$TEMP_DIR"
    read -r -p "Press Enter to close..."
    exit 1
  fi
done

for F in "${FILES[@]}"; do
  mv -f "$TEMP_DIR/$F" "$TARGET_DIR/$F"
done
rm -rf "$TEMP_DIR"

echo ""
echo "[SUCCESS] Vande Sisters is installed and up to date!"
echo "Folder location: $TARGET_DIR"
echo ""
echo "Next step: Quit Chrome completely (Cmd + Q) and reopen it."
echo ""
read -r -p "Press Enter to close..."