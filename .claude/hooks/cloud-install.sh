#!/bin/bash
# Installs npm dependencies when a Claude Code cloud session starts.
# On a local machine CLAUDE_CODE_REMOTE is unset, so this does nothing.

if [ "$CLAUDE_CODE_REMOTE" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR" || exit 1

# npm ci wipes node_modules, stamp included, so a failed install is retried.
stamp=node_modules/.cloud-install.sha256
if sha256sum --check --status "$stamp" 2>/dev/null; then
  exit 0
fi

# Whatever this script prints lands in Claude's context: stay quiet on success.
log=$(mktemp)
if npm ci --no-audit --no-fund >"$log" 2>&1; then
  sha256sum package.json package-lock.json >"$stamp"
else
  echo "Installing dependencies with 'npm ci' failed. Fix this before building:"
  # npm puts the cause first and ends with usage help.
  grep -m 15 '^npm error' "$log" || tail -n 15 "$log"
fi
rm -f "$log"
exit 0
