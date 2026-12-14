#!/usr/bin/env bash
# Erzeugt alle Seiten (de/en/fr/it, Sidebar) beim Build frisch aus den Hilfetexten des Hauptrepos.
# Quelle: eMatChef/eMatChef1, Branch HELP_SOURCE_REF (Standard develop); in der App bearbeitete Texte erscheinen so ohne Commit hier.
# Lokal: HELP_SOURCE_DIR=<Pfad zum Hauptrepo> nimmt den Arbeitsstand dieses Ordners statt GitHub.
set -euo pipefail
if [ -n "${HELP_SOURCE_DIR:-}" ]; then
  node "$HELP_SOURCE_DIR/scripts/gen-help-docs.mjs" "$(pwd)"
  exit 0
fi
ref="${HELP_SOURCE_REF:-develop}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git clone -q --depth 1 --branch "$ref" --filter=blob:none --sparse https://github.com/eMatChef/eMatChef1.git "$tmp"
git -C "$tmp" sparse-checkout set frontend/src/locales frontend/src/config scripts
node "$tmp/scripts/gen-help-docs.mjs" "$(pwd)"
