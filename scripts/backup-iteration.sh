#!/usr/bin/env bash
set -euo pipefail

# Iteration backup guardrail: create full working tree archive and git bundle,
# then upload both plus checksums to the approved Google Drive folder.
# Usage: scripts/backup-iteration.sh [--local]

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
COMMIT="$(git -C "$ROOT" rev-parse --short HEAD)"
BRANCH="$(git -C "$ROOT" rev-parse --abbrev-ref HEAD)"
BACKUP_DIR="${BACKUP_DIR:-/data/backups/iterations}"
FOLDER_ID="${GDRIVE_FOLDER_ID:-17C6dMD40HMuCplEeCMBsgMVhI8EvbYMI}"
REMOTE="${GDRIVE_REMOTE:-gdrive:}"
LOCAL_ONLY=0

if [ "${1:-}" = "--local" ]; then
  LOCAL_ONLY=1
fi

mkdir -p "$BACKUP_DIR"

ARCHIVE_NAME="advegen-rebuild-${STAMP}-${COMMIT}.tar.gz"
BUNDLE_NAME="advegen-rebuild-${STAMP}-${COMMIT}.bundle"
CHECKSUM_NAME="advegen-rebuild-${STAMP}-${COMMIT}.sha256"
ARCHIVE_PATH="$BACKUP_DIR/$ARCHIVE_NAME"
BUNDLE_PATH="$BACKUP_DIR/$BUNDLE_NAME"
CHECKSUM_PATH="$BACKUP_DIR/$CHECKSUM_NAME"

tar -C "$ROOT" -czf "$ARCHIVE_PATH" \
  --exclude='./node_modules' \
  --exclude='./dist' \
  --exclude='./.astro' \
  --exclude='./.vercel' \
  --exclude='./.git' \
  --exclude='./.env' \
  --exclude='./.env.local' \
  --exclude='./.env.development' \
  --exclude='./.env.production' \
  --exclude='./.env.preview' \
  --exclude='./.env.test' \
  --exclude='*.log' \
  .

git -C "$ROOT" bundle create "$BUNDLE_PATH" --all
(cd "$BACKUP_DIR" && sha256sum "$ARCHIVE_NAME" "$BUNDLE_NAME" > "$CHECKSUM_NAME")

echo "Backup created: branch=$BRANCH commit=$COMMIT"
echo "Archive: $ARCHIVE_PATH"
echo "Bundle: $BUNDLE_PATH"
echo "Checksums: $CHECKSUM_PATH"

if [ "$LOCAL_ONLY" -eq 1 ]; then
  echo "Local only mode, upload skipped."
  exit 0
fi

if ! command -v rclone >/dev/null 2>&1; then
  echo "rclone is required for Google Drive upload." >&2
  exit 1
fi

if ! rclone listremotes | grep -qx "$REMOTE"; then
  echo "Google Drive remote $REMOTE is not configured." >&2
  echo "Configure once with: rclone config create gdrive drive" >&2
  echo "Then rerun this script to upload to folder $FOLDER_ID." >&2
  exit 1
fi

for FILE in "$ARCHIVE_PATH" "$BUNDLE_PATH" "$CHECKSUM_PATH"; do
  NAME="$(basename "$FILE")"
  rclone copyto "$FILE" "${REMOTE}${NAME}" --drive-root-folder-id "$FOLDER_ID"
done

echo "Uploaded archive, bundle and checksums to Google Drive folder $FOLDER_ID"
