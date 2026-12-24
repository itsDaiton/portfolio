#!/bin/bash
# Installs dependencies when a Claude Code cloud session starts.
# On a local machine CLAUDE_CODE_REMOTE is unset, so this does nothing.

if [ "$CLAUDE_CODE_REMOTE" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR" || exit 1

# Whatever this script prints lands in Claude's context: stay quiet on success.
# CI=true keeps pnpm from asking questions nobody can answer.
if ! log=$(CI=true pnpm install --frozen-lockfile 2>&1); then
  echo "Installing dependencies with 'pnpm install' failed. Fix this before building:"
  tail -n 15 <<<"$log"
fi
exit 0
