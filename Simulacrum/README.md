# Simulacrum

Simulacrum is an unofficial, fan-made damage calculator for Warframe, named after the room in the game where weapons are tried on chosen enemies. It is not affiliated with, endorsed by, or connected to Digital Extremes.

## Features

- Pick a weapon (primary, secondary, melee, archgun, archmelee, companion weapons) and see its damage numbers.
- Choose mods, including weapon-specific augments, and set a progenitor bonus element (Kuva, Tenet, Coda).
- Turn on buffs from arcanes, warframe abilities, Incarnon evolutions and other sources.
- Add custom percentage modifiers.
- Choose an enemy and see results per damage type, critical tiers, status and arsenal-style stats.
- A breakdown explains how the numbers were calculated.
- Engagement settings (Enemy tab): distance, blast distance, target size, spread state and reload counting drive damage falloff, range cut-off, projectile travel time, pellet hit chance, recoil drift (class default or your own value, lowered by recoil mods) and a shot-by-shot time to kill (damage over time ramps up as procs stack).
- Melee weapons: choose a stance and a combo; damage per second and the kill use the combo's hits per second, average hit multiplier, physical bonuses and forced procs (combo lengths are approximate).
- "Copy build" and "Reset" buttons.

The page has four tabs (Weapon, Buffs, Enemy, Breakdown) and a result column beside them that shows the enemy, the time to kill, damage per shot, DPS, critical tiers, damage by type and the active buffs.

## Ways to run it

### 1. Local web server (development)

Opening `site/index.html` straight from disk does not work, because the page fetches its data files from `site/data/`. Serve the folder instead:

```
powershell -ExecutionPolicy Bypass -File tools\serve.ps1
```

Then open http://localhost:8765 in your browser. Pass `-Port N` to use another port.

### 2. Windows desktop app

Users install it with the setup from the [Releases page](https://github.com/Kanye345/Simulacrum/releases/latest): `Simulacrum-setup-x.y.z.exe` installs for the current user (no admin) to `%LOCALAPPDATA%\Programs\Simulacrum`, adds Desktop and Start Menu shortcuts and an entry in Installed apps, and the app keeps itself up to date (below).

To build it, run:

```
desktop\build.ps1
```

`desktop\build.ps1 -Installer` also writes the setup, `dist\Simulacrum-setup-<version>.exe`, from `desktop\installer.nsi`. That needs NSIS: the script finds `makensis.exe` on PATH, in `C:\Program Files (x86)\NSIS` or `C:\Program Files\NSIS`, or in Tauri's cache (`%LOCALAPPDATA%\tauri\NSIS`). The setup is not committed (`.gitignore`); it is published on GitHub Releases.

The app is a window of its own without a title bar: the page's app bar carries the window buttons and moves the window. It needs the Microsoft Edge WebView2 Runtime (part of Windows 11 and of Microsoft Edge); its three SDK files lie in `desktop\webview2\` (NuGet package Microsoft.Web.WebView2 1.0.4370.26, Microsoft's licence beside them) and are copied next to the .exe. Building needs the .NET Framework `csc.exe` (the build script looks for `C:\WINDOWS\Microsoft.NET\Framework64\v4.0.30319\csc.exe`). It creates `dist\Simulacrum\` with an icon, a small launcher .exe, the single-file page and the install scripts. Then run `install.ps1` from that dist folder. It installs for the current user (no admin needed) and adds Desktop and Start Menu shortcuts. `uninstall.ps1` removes it. This script route remains as an alternative to the setup.

#### Version

`desktop\version.txt` (X.Y.Z) is the one version number. The build writes it into the exe's file properties (assembly attributes), the manifest and the code (`AppVersion.Text`), and the window's title, shown in the taskbar, reads "Simulacrum X.Y.Z". `build.ps1 -Version X.Y.Z` builds another version without changing the file (for testing the update path).

#### Setup switches

`/S` installs silently. `/S /RELAUNCH` (what the in-app update uses) also starts the app when done. `/D=<folder>`, the last switch, installs somewhere else. The setup replaces only the app's own files (the same list as `install.ps1`), so anything else in the folder stays; it closes a running copy first (it asks; in silent mode it waits ten seconds for the app to close itself and then closes it).

#### User data

The WebView2 profile, which holds the saved builds and settings (the page's local storage), is in `%LOCALAPPDATA%\Simulacrum\webview`, outside the install folder, so installing or updating never touches it. The updater keeps `update.json` (last check, skipped version) and `update.log` there too. The uninstaller asks before deleting that folder.

#### Updates

After the window shows, the app asks `https://api.github.com/repos/Kanye345/Simulacrum/releases/latest` once per start and at most every six hours. It ignores drafts and prereleases, reads the `vX.Y.Z` tag and looks for the asset `Simulacrum-setup-X.Y.Z.exe`. The checksum is the asset's `digest` (`sha256:...`) or, failing that, a `Simulacrum-setup-X.Y.Z.exe.sha256` asset; without either it offers nothing. If the version is newer, a dialog shows the release notes with Install now, Later and Skip this version. Install now downloads the setup to `%TEMP%\Simulacrum-update`, checks its SHA-256, starts it with `/S /RELAUNCH` and closes the app; the setup reopens it. Being offline, rate limits and HTTP errors are silent and go to `update.log`. The environment variable `SIMULACRUM_UPDATE_URL` replaces the address (and lifts the six-hour pause), for testing against a local copy of the answer.

#### Cutting a release

1. Bump `desktop\version.txt`.
2. Write `desktop\release-notes\v<version>.md` (the release text on GitHub and in the update dialog).
3. Commit, and have that commit on `main` on GitHub.
4. Run `powershell -NoProfile -ExecutionPolicy Bypass -File desktop\release.ps1`. It refuses a version whose tag exists locally or on GitHub, builds the app and the setup, writes `Simulacrum-setup-<version>.exe.sha256`, refreshes the ready-to-run copy at the repository root and runs `gh release create v<version>` with both files. `-DryRun` does everything but the upload and prints the command.
5. Commit the refreshed build (`Simulacrum.exe`, `app\`, `dist\Simulacrum`).

### 3. Single-file page

The build also writes a self-contained page at `dist\Simulacrum\app\index.html`, with all stylesheets, scripts and data embedded and the `img` folder (card frames, polarity signs, the card fonts) beside it. It can be opened directly in a browser, with no server.

To build only that page, without the launcher and without touching `dist`:

```
powershell -ExecutionPolicy Bypass -File desktop\build.ps1 -PageOnly <folder>
```

This writes `<folder>\index.html` and `<folder>\img\`.

The pictures of weapons, mods, enemies and buffs and the two interface fonts are loaded from the web (content.warframe.com, browse.wf, wiki.warframe.com, Google Fonts). Without a connection the calculator works the same, with names in place of pictures.

## Files

| Path | What it is |
| --- | --- |
| `site/index.html` | The page: header with the tabs, the place of the shown view, the result column, the footer |
| `site/css/tokens.css` | Colours, sizes, fonts, the focus ring |
| `site/css/base.css` | Page ground, type, links, focus |
| `site/css/components.css` | App bar and tabs, buttons, fields, headings, choices, bars, tables |
| `site/css/pickers.css` | What a view picks from: section list, buff and perk plates, tiles, help toggle, search list |
| `site/css/gamecard.css`, `mod.css` | The game's mod card, slots and arcanes; what this app puts around them (selected, equipped, blocked) |
| `site/css/shell.css` | Page frame and result column, narrow windows: the result column stays beside the view down to 1360 px of page width, so that it does in the desktop app's window (1400 px outside, about 1367 px inside); below that it stands under the view |
| `site/css/views.css` | The views: Weapon, Buffs, Incarnon, Enemy, Breakdown |
| `site/css/views/weapon.css`, `buffs.css`, `enemy.css`, `breakdown.css` | What each view needs beyond that |
| `site/js/engine.js` | Constants and `calculate`: the damage calculation and the shot-by-shot kill (debuffs build up in Auto mode) |
| `site/js/rules.js` | Rules around the data: labels, weapon categories, buff entries, rivens, attacks, custom rows |
| `site/js/art.js` | The picture lookup |
| `site/js/state.js` | The state `S`, saving and loading, indexes, building the model, `solve`, the actions |
| `site/js/ui.js` | Escaping, icons, the controls, the search pickers, `mount`, the event distribution, the view registry |
| `site/js/cards.js` | The mod card, slots, arcanes and damage type signs |
| `site/js/rail.js` | The result column |
| `site/js/insights.js` | Derived numbers for the views: the steps of the calculation, the value of each mod, base against modded, the enemy |
| `site/js/views/weapon.js`, `buffs.js`, `incarnon.js`, `enemy.js`, `breakdown.js` | The views (Incarnon is a section of Buffs) |
| `site/js/selftest.js` | `__selfTest` |
| `site/js/app.js` | Start, `update()`, the tabs |
| `site/data/weapons.json`, `mods.json`, `enemies.json`, `buffs.json`, `incarnon.json`, `stances.json` | Game data (`stances.json`: melee stance combos, used by the Stance and Combo choices of melee weapons) |
| `site/data/art-items.json`, `art-buffs.json`, `art-incarnon.json` | Addresses of the pictures |
| `site/img/` | Card frames, polarity signs, the card fonts, the damage type signs |
| `tools/serve.ps1` | The local web server |
| `tools/convert.pl`, `luaparse.pm`, `merge_research.pl` | Build the game data (below) |
| `tools/convert_stances.pl` | Writes `site/data/stances.json` (melee stance combos: hits, damage multipliers, combo length) from the wiki module in `research/wiki_raw/`; notes in `research/stances-notes.md` |
| `tools/art/items.cjs`, `buffs.cjs`, `incarnon.cjs` | Write the three picture files; `sheet.cjs` and `fehlend.cjs` make contact sheets and lists of missing pictures to check them |
| `desktop/build.ps1` | Builds the desktop app and the single-file page; `make-icon.ps1` draws the icon, `Launcher.cs` is the window (WebView2, no title bar; started with `--check <file>` it loads the page without showing a window and writes what the page reports), `app.manifest` keeps it sharp on scaled displays |
| `desktop/install.ps1`, `uninstall.ps1` | Install and remove the desktop app for the current user without the setup |
| `desktop/installer.nsi` | The NSIS setup (`build.ps1 -Installer`) |
| `desktop/version.txt` | The app's version, X.Y.Z |
| `desktop/release.ps1`, `release-notes/` | Publishing a release on GitHub, and the notes of each version |
| `research/` | Buff research behind the data (below) |
| `redesign/` | The redesign: design brief, build contract, mockups, the app before the redesign, check pictures |

## Self-tests

Open the app in a browser, open the developer console, and run:

```
__selfTest()
```

## How the data was made

- `tools/convert.pl` reads the wiki's Lua data modules, treated strictly as text and never run, and writes trimmed JSON for the calculator. `tools/luaparse.pm` is the table parser it uses. Usage: `perl tools/convert.pl RAW_DIR OUT_DIR`.
- `research/` holds buff research as JSON (arcanes, abilities, Incarnon, other sources, a mods audit), each with a `*-notes.md` file. `research/SCHEMA.md` describes the format. The notes say the values came from wiki.warframe.com, and that anything the wiki did not give is listed as not modelled.
- `tools/merge_research.pl` runs after `convert.pl`. It merges the research JSON into `site/data/` (mods, buffs, Incarnon). For abilities it reads `research/abilities-v3-1..10`, `-helminth`, `-vehicles` once `abilities-v3-1.json` exists (else the v2 files), writes `formerIds` from `replaces`, and stops with the entry id when an augment key, an `aug`/`augOff` reference or an old id is wrong.
- Ability augments are toggles inside their ability's box in the Buffs view (`entry.augments`, effects tagged `aug`/`augOff`, `rules.js`); the Helminth Invigorations are entries of source `invigoration`; `IDX.former` maps old entry ids to their new ones for the favourites.
- `tools/convert_stances.pl` reads the wiki's Lua module `Module:Stances/data` the same way (text only, never run) and writes `site/data/stances.json`. Usage: `perl tools/convert_stances.pl research/wiki_raw/Module_Stances_data.lua site/data`.
- Update 45 ("Tau"): the weapon and stance data follow the wiki revisions of 2026-12-08/09 (the weapon calc flags `calcIgnoresFireRate` and `calcIgnoresReload` in `weapons.json`, new finisher hits in `stances.json`). The engine has the provisional Bind, Marrow and Rend damage types and the Fornax Drowners and Sump Dazannah columns, built on the pre-release wiki pages; sources, what is provisional and what is not modelled yet are in `research/u45-tau-notes.md`. Batch 2 (`research/u45-tau-notes-2.md`): Rauta Prime and Vitrica Prime, new mods and arcanes (Kinbound set levels, Overkill, Caustic and Sensate mods), the multiplicative Tau status chance and the confirmed Bind, Marrow and Rend rules; `tools/art/add_wiki_item_art.pl` (list in `tools/art/wiki-item-art.json`) gives weapons and mods without a game picture their wiki picture, and `mods-audit.json` entries may carry a `mod` object for mods the Lua module lacks.
- `tools/art/` writes the picture files `site/data/art-*.json` from the game's export and the wiki. `tools/art/add_ability_icons.pl` (perl, run from `Simulacrum/` after `buffs.cjs`) gives every ability, ability debuff, Helminth entry and passive without a picture its wiki icon from `tools/art/ability-icons-wiki.json` (Module:Ability/data); passives, which have no wiki icon, and Warframe tiles without a picture get the Warframe's wiki portrait.
- The other files in `research/` are implementation and audit briefs.

The raw wiki Lua modules the weapons, mods and enemies come from are in `research/wiki_raw/` (`perl tools/convert.pl research/wiki_raw OUT_DIR`). `tools/add_engagement_stats.pl` is a one-off patch that gave the Accuracy, Projectile Speed and Blast Range mod lines their effects in `site/data/mods.json` and `research/mods-audit.json`. `tools/add_recoil_stat.pl` is the same kind of one-off patch for the Weapon Recoil lines (mods, the Deadhead and Pax Soar arcanes and the Incarnon perks that state a recoil value; the research sources are patched and `buffs.json` and `incarnon.json` regenerated with `merge_research.pl`). `tools/add_incarnon_speed_accuracy.pl` (Incarnon Projectile Speed and Accuracy perks) and `tools/add_beam_range_stat.pl` (Beam Range mods) are patches of the same kind. `tools/stat_coverage.pl` writes `research/STAT-COVERAGE.md`, how many weapons have each of the stats of the Weapon view's "Range and accuracy" group. The finished data is in `site/data/`.

## Data source and licence

The game data comes from wiki.warframe.com, whose content is licensed under CC BY-SA. The data files in `site/data/` and `research/` keep that attribution and are share-alike: if you reuse or redistribute them, credit the wiki and keep the same licence.

Warframe and its names are trademarks of Digital Extremes. The pictures and card frames belong to Digital Extremes and are used here for a non-commercial fan work.

Licence: not chosen yet (all rights reserved until one is added)
