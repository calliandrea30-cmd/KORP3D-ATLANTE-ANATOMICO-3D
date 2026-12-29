#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/app"

PORT=8080
echo "=========================================================="
echo "💀 Vesalio Studio — Atlante di Anatomia Umana 3D"
echo "=========================================================="
echo "Avvio del server locale per visualizzazione e test..."
echo "Disponibile su Mac all'indirizzo:   http://localhost:$PORT"

# Trova l'indirizzo IP locale del Mac per aprirlo da iPad su Wi-Fi
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "IP_LOCALE")
if [ "$IP" != "IP_LOCALE" ]; then
  echo "Disponibile su iPad via Wi-Fi:     http://$IP:$PORT"
fi
echo "=========================================================="
echo "Premi CTRL+C per arrestare il server."

# Prova ad aprire il browser su Mac
(sleep 1 && open "http://localhost:$PORT") &

python3 -m http.server $PORT
