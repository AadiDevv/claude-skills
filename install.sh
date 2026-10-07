#!/usr/bin/env bash
# Branche chaque skill de ce repo dans ~/.claude/skills via un lien symbolique.
# Idempotent : à relancer après l'ajout d'un nouveau skill ou sur une nouvelle machine.
# Les modifications d'un skill existant n'ont PAS besoin de relancer ce script.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
mkdir -p "$TARGET"

for skill in "$REPO_DIR"/skills/*/; do
  name="$(basename "$skill")"
  dest="$TARGET/$name"
  if [ -L "$dest" ]; then
    ln -sfn "${skill%/}" "$dest"
    echo "ok      $name"
  elif [ -e "$dest" ]; then
    echo "SKIP    $name (un dossier réel existe déjà dans $TARGET, à déplacer dans le repo)"
  else
    ln -s "${skill%/}" "$dest"
    echo "linked  $name"
  fi
done

# Signale les liens morts (skill supprimé ou renommé dans le repo)
for link in "$TARGET"/*; do
  if [ -L "$link" ] && [ ! -e "$link" ]; then
    echo "DEAD    $(basename "$link") (lien mort, supprime-le : rm \"$link\")"
  fi
done
