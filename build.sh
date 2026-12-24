#!/bin/sh
set -eu
./b blood build moth.root --target wasm32-unknown-unknown --emit cdylib --opt z -o moth.wasm
mkdir -p dist
python3 -I -c "import base64;h=open('page.html').read();assert h.count('__WASM__')==1;open('dist/index.html','w').write(h.replace('__WASM__',base64.b64encode(open('moth.wasm','rb').read()).decode()))"
