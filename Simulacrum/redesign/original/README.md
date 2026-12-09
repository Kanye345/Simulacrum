# Warframe Damage Calculator

An unofficial, fan-made damage calculator for Warframe. It is not affiliated with, endorsed by, or connected to Digital Extremes.

## Features

- Pick a weapon (primary, secondary, melee, archgun, archmelee, companion weapons) and see its damage numbers.
- Choose mods, including weapon-specific augments, and set a progenitor bonus element (Kuva, Tenet, Coda).
- Turn on buffs from arcanes, warframe abilities, Incarnon evolutions and other sources.
- Add custom percentage modifiers.
- Choose an enemy and see results per damage type, critical tiers, status and arsenal-style stats.
- A "How this was calculated" section explains the numbers.
- "Copy build summary" and "Reset" buttons.

## Ways to run it

### 1. Local web server (development)

Opening `site/index.html` straight from disk does not work, because the page fetches its data files from `site/data/`. Serve the folder instead:

```
powershell -ExecutionPolicy Bypass -File tools\serve.ps1
```

Then open http://localhost:8765 in your browser. Pass `-Port N` to use another port.

### 2. Windows desktop app

Run:

```
desktop\build.ps1
```

This needs Microsoft Edge and the .NET Framework `csc.exe` (the build script looks for `C:\WINDOWS\Microsoft.NET\Framework64\v4.0.30319\csc.exe`). It creates `dist\Warframe Damage Calculator\` with an icon, a small launcher .exe, the single-file page and the install scripts. Then run `install.ps1` from that dist folder. It installs for the current user (no admin needed) and adds Desktop and Start Menu shortcuts. `uninstall.ps1` removes it.

### 3. Single-file page

The build also writes a self-contained page at `dist\Warframe Damage Calculator\app\index.html`, with all data embedded. It can be opened directly in a browser, with no server.

## Self-tests

Open the app in a browser, open the developer console, and run:

```
__selfTest()
```

## How the data was made

- `tools/convert.pl` reads the wiki's Lua data modules, treated strictly as text and never run, and writes trimmed JSON for the calculator. `tools/luaparse.pm` is the table parser it uses. Usage: `perl tools/convert.pl RAW_DIR OUT_DIR`.
- `research/` holds buff research as JSON (arcanes, abilities, Incarnon, other sources, a mods audit), each with a `*-notes.md` file. `research/SCHEMA.md` describes the format. The notes say the values came from wiki.warframe.com, and that anything the wiki did not give is listed as not modelled.
- `tools/merge_research.pl` runs after `convert.pl`. It merges the research JSON into `site/data/` (mods, buffs, Incarnon).
- The other files in `research/` are implementation and audit briefs.

The raw wiki downloads are not included, so `convert.pl` cannot be re-run from this release alone. The finished data is in `site/data/`.

## Data source and licence

The game data comes from wiki.warframe.com, whose content is licensed under CC BY-SA. The data files in `site/data/` and `research/` keep that attribution and are share-alike: if you reuse or redistribute them, credit the wiki and keep the same licence.

Warframe and its names are trademarks of Digital Extremes.

Licence: not chosen yet (all rights reserved until one is added)
