# Simulacrum
Damage Calc for Warframe

An unofficial, fan-made damage calculator for Warframe. Not affiliated with, endorsed by, or connected to Digital Extremes.

## Repository layout

| Path | What it is |
| --- | --- |
| `Simulacrum.exe`, `app/`, `*.dll`, `app.ico` | The ready-to-run Windows desktop build (WebView2 launcher + bundled app) |
| `install.ps1` / `uninstall.ps1` | Install / uninstall the desktop build |
| `Simulacrum/` | Full project source — see [`Simulacrum/README.md`](Simulacrum/README.md) |
| `Simulacrum/site/` | The web app (HTML, CSS, JS, data) |
| `Simulacrum/desktop/` | Desktop launcher source and build scripts |
| `Simulacrum/tools/` | Data conversion and dev scripts |
| `Simulacrum/research/` | Research notes, calculation logic, ability/mod data |
| `Simulacrum/redesign/` | Redesign mockups and reference material |
| `Simulacrum/dist/` | Packaged release and source zip |

## Quick start

Run `Simulacrum.exe`, or serve the web app for development:

```
powershell -ExecutionPolicy Bypass -File Simulacrum\tools\serve.ps1
```

Then open http://localhost:8765.
