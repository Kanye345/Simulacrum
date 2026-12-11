# Simulacrum
Damage Calc for Warframe

An unofficial, fan-made damage calculator for Warframe. Not affiliated with, endorsed by, or connected to Digital Extremes.

## Repository layout

| Path | What it is |
| --- | --- |
| `Simulacrum.exe`, `app/`, `*.dll`, `app.ico` | The ready-to-run Windows desktop build (WebView2 launcher + bundled app) |
| `install.ps1` / `uninstall.ps1` | Install / uninstall the desktop build without the setup |
| `Simulacrum/` | Full project source — see [`Simulacrum/README.md`](Simulacrum/README.md) |
| `Simulacrum/site/` | The web app (HTML, CSS, JS, data) |
| `Simulacrum/desktop/` | Desktop launcher source and build scripts |
| `Simulacrum/tools/` | Data conversion and dev scripts |
| `Simulacrum/research/` | Research notes, calculation logic, ability/mod data |
| `Simulacrum/redesign/` | Redesign mockups and reference material |
| `Simulacrum/dist/` | Packaged release and source zip (the setup exe is built there but published on Releases, not committed) |

## Install

Download `Simulacrum-setup-x.y.z.exe` from the [Releases page](https://github.com/Kanye345/Simulacrum/releases/latest) and run it. It installs for your Windows account only (no administrator rights) to `%LOCALAPPDATA%\Programs\Simulacrum` and adds Desktop and Start Menu shortcuts. After that the app keeps itself up to date: when it starts, it checks the Releases page and offers a newer version (Install now, Later, or Skip this version).

It needs the Microsoft Edge WebView2 Runtime, which Windows 10 and 11 usually have; the setup offers to download it if it is missing. Uninstall it from Settings > Apps.

The older route still works: run `install.ps1` from this folder (`uninstall.ps1` removes it).

## Quick start

Run `Simulacrum.exe`, or serve the web app for development:

```
powershell -ExecutionPolicy Bypass -File Simulacrum\tools\serve.ps1
```

Then open http://localhost:8765.
