#!/usr/bin/env bash
# Checks the static pages of a running site: smoke.sh <base-url>
set -u
base="${1%/}"
fail=0
for path in / /about /map /legal/privacy-policy; do
  got=$(curl -s -o /dev/null -w '%{http_code}' -L --max-time 20 "$base$path")
  if [ "$got" = 200 ]; then echo "ok   $path"; else echo "FAIL $path $got"; fail=1; fi
done
curl -s -L --max-time 20 "$base/" | grep -q "Invisible Hotels" || { echo "FAIL / has no title"; fail=1; }
exit $fail
