#!/bin/bash

echo "========================================"
echo "   Thanda Thanda Mango Shake"
echo "========================================"
echo ""

# Kill any existing server on port 8000
if command -v fuser &> /dev/null; then
    fuser -k 8000/tcp 2>/dev/null
elif command -v lsof &> /dev/null; then
    lsof -ti:8000 | xargs -r kill -9 2>/dev/null
else
    echo "Note: Could not auto-kill old server (fuser/lsof not found)"
fi

# Get local IP
IP=$(ip -4 -brief addr show wlan0 2>/dev/null | awk '{print $3}' | cut -d/ -f1)

if [ -z "$IP" ]; then
    IP=$(ip -4 -brief addr show | grep -v 'lo' | head -1 | awk '{print $3}' | cut -d/ -f1)
fi

if [ -z "$IP" ]; then
    IP="YOUR_IP_HERE"
fi

echo "Open this on your phone (same WiFi):"
echo ""
echo "   http://${IP}:8000"
echo ""
echo "Press Ctrl + C to stop the server."
echo ""

cd "$(dirname "$0")"
python3 -m http.server 8000
