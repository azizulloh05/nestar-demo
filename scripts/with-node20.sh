#!/usr/bin/env bash
set -e

NVM_SCRIPT="${NVM_DIR:-$HOME/.nvm}/nvm.sh"
if [[ ! -f "$NVM_SCRIPT" ]]; then
  echo "Node 20 is required. Install nvm or run this project with Node 20.9+ directly." >&2
  exit 1
fi

source "$NVM_SCRIPT"
nvm use >/dev/null
exec "$@"
