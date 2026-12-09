#!/usr/bin/env bash
# Renders wiki pages headlessly and keeps the list of their pictures as JSON.
# Usage: wiki-batch.sh <Page_Name>...   -> ref/wiki/<Page_Name>.json
cd "$(dirname "$0")/.." || exit 1
mkdir -p ref/wiki
export DESIGN_BROWSER='C:\Program Files\Google\Chrome\Application\chrome.exe'
probe="$(cat tools/wiki-probe.js)"
for page in "$@"; do
  slug="$(printf '%s' "$page" | tr '/()' '___' | tr -d "'")"
  timeout 120 node "/c/Users/Anwender/.claude/skills/design-suite/scripts/render.mjs" "https://wiki.warframe.com/w/$page" \
    --size 1280x800 --wait 6000 --eval "$probe" --out "ref/wiki/$slug.png" 2> "ref/wiki/$slug.err" > /dev/null
  node -e '
    const fs = require("fs");
    const text = fs.readFileSync(process.argv[1], "utf8");
    const from = text.indexOf("PROBE{"), to = text.indexOf("ENDPROBE");
    if (from < 0 || to < 0) { console.log(process.argv[2] + ": no probe output"); process.exit(0); }
    const data = JSON.parse(text.slice(from + 5, to));
    fs.writeFileSync(process.argv[1].replace(/\.err$/, ".json"), JSON.stringify(data));
    console.log(process.argv[2] + ": " + data.rows.length + " pictures, " + data.title);
  ' "ref/wiki/$slug.err" "$page"
done
