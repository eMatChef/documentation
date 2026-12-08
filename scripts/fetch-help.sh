#!/usr/bin/env bash
# Erzeugt die Seitenhilfe (de/hilfe/department|grossanlass) beim Build frisch aus den App-Texten des Hauptrepos.
# Quelle: eMatChef/eMatChef1, Branch HELP_SOURCE_REF (Standard develop); dort bearbeitete Hilfetexte erscheinen so ohne Commit hier.
set -euo pipefail
ref="${HELP_SOURCE_REF:-develop}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git clone -q --depth 1 --branch "$ref" --filter=blob:none --sparse https://github.com/eMatChef/eMatChef1.git "$tmp"
git -C "$tmp" sparse-checkout set frontend/src/locales frontend/src/config scripts
node "$tmp/scripts/gen-help-docs.mjs" "$(pwd)"
