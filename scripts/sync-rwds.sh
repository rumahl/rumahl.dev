#!/usr/bin/env bash
set -euo pipefail

# Refresh the RWDS token and component layer from the rumahl.com repository.
# The developer site uses RWDS directly; do not fork its visual values.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WEBSITE="${RUMAHL_WEBSITE:-$ROOT/../website}"

if [ ! -f "$WEBSITE/app/rwds-tokens.css" ] || [ ! -f "$WEBSITE/components/rwds/rwds.css" ]; then
  echo "RWDS source not found at $WEBSITE" >&2
  echo "Set RUMAHL_WEBSITE to the rumahl.com checkout." >&2
  exit 1
fi

cp "$WEBSITE/app/rwds-tokens.css" "$ROOT/assets/rwds-tokens.css"
cp "$WEBSITE/components/rwds/rwds.css" "$ROOT/assets/rwds.css"
echo "Synced RWDS tokens and components from $WEBSITE"
