@AGENTS.md

## Cloud sessions

`.claude/hooks/cloud-install.sh` runs `pnpm install` when a Claude Code cloud session starts, and does nothing on a local machine. Cloud machines default to Node 22, which every dependency supports; CI and Render use the version in `.nvmrc`.
