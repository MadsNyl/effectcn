#!/bin/sh
# Draws the social image and the app icons into public/ with headless Chrome.
# Needs macOS (sips). Run it after changing og.html or icon.html:  sh scripts/images/make.sh
set -eu
here=$(cd "$(dirname "$0")" && pwd)
out="$here/../../public"
chrome=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}

shot() {
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --default-background-color=00000000 --screenshot="$out/$1" --window-size="$2" "file://$here/$3" 2>/dev/null
}

shot og.png 1200,630 og.html
# Headless Chrome's window can't be narrower than 500px, so the small icons are scaled down from the large one.
shot icon-512.png 512,512 icon.html
sips -z 192 192 "$out/icon-512.png" --out "$out/icon-192.png" >/dev/null
sips -z 180 180 "$out/icon-512.png" --out "$out/apple-touch-icon.png" >/dev/null
