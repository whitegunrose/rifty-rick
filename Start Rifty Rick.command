#!/bin/bash
cd "$(dirname "$0")" || exit 1

if command -v go >/dev/null 2>&1; then
  exec go run ./cmd/rifty "$@"
fi

echo ""
echo "  Go isn't installed, so Rifty Rick is starting with Python instead."
echo "  To use the Go server, install Go from https://go.dev/dl/ or run: brew install go"
echo ""

if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 isn't installed either. Install Go (above), or run 'xcode-select --install', then try again."
  read -r -p "Press Return to close." _; exit 1
fi

PORT=8000
while python3 -c "import socket,sys; s=socket.socket(); s.settimeout(0.3); sys.exit(0 if s.connect_ex(('127.0.0.1',$PORT))==0 else 1)"; do
  PORT=$((PORT+1))
done
URL="http://localhost:$PORT/"

python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT INT TERM

for _ in 1 2 3 4 5 6 7 8 9 10; do
  python3 -c "import socket,sys; s=socket.socket(); sys.exit(0 if s.connect_ex(('127.0.0.1',$PORT))==0 else 1)" && break
  sleep 0.3
done

if [ -d "/Applications/Dia.app" ]; then open -a "Dia" "$URL"; else open "$URL"; fi

echo "  Rifty Rick is running at $URL"
echo "  Keep this window open while you play. Close it or press Ctrl+C to stop."
echo ""
wait $SERVER
