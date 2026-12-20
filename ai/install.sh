#!/usr/bin/env bash
# Install Jazz UI Kit AI pack into a project.
# Usage: ./install.sh [target-project-dir]   (default: current dir)
# Safety: refuses to write through symlinks; refuses to overwrite an
# existing differing file unless JAZZ_FORCE=1. Copies skill files only —
# never executes downloaded code, never touches secrets.
set -euo pipefail
SRC="$(cd "$(dirname "$0")" && pwd)"
DEST="${1:-.}"
mkdir -p "$DEST"
DEST="$(cd "$DEST" && pwd)"

install_file() {
  local from="$1" to="$2"
  # Refuse symlinked destination or parent components under DEST
  # (checked BEFORE mkdir so nothing is created through a symlink).
  local rel="${to#"$DEST"/}" part="$DEST"
  local IFS='/'
  for seg in $rel; do
    part="$part/$seg"
    if [ -L "$part" ]; then
      echo "Refusing to write through symlink: $part" >&2; exit 1
    fi
  done
  unset IFS
  mkdir -p "$(dirname "$to")"
  if [ -f "$to" ] && ! cmp -s "$from" "$to" && [ "${JAZZ_FORCE:-0}" != "1" ]; then
    echo "Exists and differs (not overwritten; JAZZ_FORCE=1 to replace): $to" >&2
    return 0
  fi
  cp "$from" "$to"
  echo "Installed: ${to#"$DEST"/}"
}

install_file "$SRC/SKILL.md" "$DEST/.claude/skills/jazz-liquid-glass/SKILL.md"
install_file "$SRC/.claude/commands/jazz-glass.md" "$DEST/.claude/commands/jazz-glass.md"
install_file "$SRC/.claude/commands/jazz-ui.md" "$DEST/.claude/commands/jazz-ui.md"
install_file "$SRC/.cursor/rules/jazz-ui-kit.mdc" "$DEST/.cursor/rules/jazz-ui-kit.mdc"
install_file "$SRC/.cursor/commands/use-jazz-glass.md" "$DEST/.cursor/commands/use-jazz-glass.md"
install_file "$SRC/.cursor/commands/use-jazz-ui.md" "$DEST/.cursor/commands/use-jazz-ui.md"
install_file "$SRC/component-index.json" "$DEST/component-index.json"
if [ -f "$DEST/AGENTS.md" ]; then
  echo "AGENTS.md exists — not overwritten. Merge manually from: $SRC/AGENTS.md"
else
  install_file "$SRC/AGENTS.md" "$DEST/AGENTS.md"
fi
echo "Jazz UI Kit AI pack installed into: $DEST"
echo "Claude Code: /jazz-glass (alias /jazz-ui)   Cursor: /use-jazz-glass   Codex: reads AGENTS.md"
echo "Skill: jazz-liquid-glass"
