#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/counters/minter-kotlin-sdk.git"
BRANCH="master"
SRC_SUBDIR="src/test/resources/subjects"
DEST_DIR="test/resources/subjects"

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

git clone \
  --depth=1 \
  --filter=blob:none \
  --sparse \
  --branch "$BRANCH" \
  "$REPO_URL" \
  "$TMP_DIR/repo"

git -C "$TMP_DIR/repo" sparse-checkout set --cone "$SRC_SUBDIR"

mkdir -p "$DEST_DIR"
find "$DEST_DIR" -mindepth 1 -delete
cp -R "$TMP_DIR/repo/$SRC_SUBDIR/." "$DEST_DIR/"

echo "Synced $SRC_SUBDIR ($BRANCH) -> $DEST_DIR"
