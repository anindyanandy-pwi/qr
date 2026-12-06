#!/bin/sh
# Copies only the files visitors need into site-worker/public
set -e
cd "$(dirname "$0")/.."
rm -rf site-worker/public && mkdir -p site-worker/public/lib
cp *.html *.js *.json *.png *.svg site-worker/public/
cp lib/* site-worker/public/lib/
cat > site-worker/public/_headers <<'H'
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
H
