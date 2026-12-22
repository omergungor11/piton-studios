#!/bin/sh
# three.js'i site-v2'nin kendi paketinden kopyalar (repoya girmez). Kullanım: sh vendor.sh
set -e
T=${THREE_DIR:-/Users/arlec/Work-Restored/piton-v2/solv/node_modules/three}
cd "$(dirname "$0")" && mkdir -p vendor
for f in build/three.module.js build/three.core.js examples/jsm/loaders/SVGLoader.js examples/jsm/environments/RoomEnvironment.js examples/jsm/controls/OrbitControls.js examples/jsm/exporters/GLTFExporter.js; do
  { echo "/* eslint-disable */"; cat "$T/$f"; } > "vendor/$(basename "$f")"
done
echo "three $(grep '"version"' "$T/package.json")"
