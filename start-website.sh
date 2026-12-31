#!/usr/bin/env bash
set -euo pipefail

# Usage: ./start-website.sh [port] [bind-address]
script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
port="${1:-8000}"
bind_address="${2:-0.0.0.0}"

exec python3 -m http.server "$port" --bind "$bind_address" --directory "$script_dir/website"
