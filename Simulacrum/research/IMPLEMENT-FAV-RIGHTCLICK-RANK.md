# Implementation brief: Favorites stars, right-click, rank-scaled card text (user approved)

Project root: `C:\Users\bagos\AppData\Local\Programs\Simulacrum\Simulacrum`. Change only `site/js/**` and `site/css/**` (tests in `site/js/selftest.js`). No node/python; you cannot run the page (the main session tests it). Read every function before changing it; keep each module's style and helpers.

## 1. Favorites
Today the star (`buffStar` in `views/buffs.js` ~184) only shows in an opened buff's detail, right before the Wiki link, so users read it as part of the link.
- Every buff box/card in every section and in search results gets the star in its top-right corner, always visible (outline when not a favorite, filled gold when it is). Clicking it toggles the favorite and must NOT also open or switch on the buff (stop the event from reaching the box's own handler; check how the delegated `data-action` dispatch works and make sure only `buffs-star` runs). Keep aria-pressed and the "Add X to Favorites" / "Remove X from Favorites" label.
- Right-click (contextmenu) on a buff box/card toggles its favorite too, with `preventDefault()` so no browser menu opens.
- In the opened detail, replace the bare star with a labelled button "Add to Favorites" / "Remove from Favorites" (with the star icon), placed apart from the Wiki link.
- The Favorites section ends with an "Add favorites" tile (same size as the boxes, a plus icon). Clicking it focuses the "Search all buffs" field and shows a short hint line "Search for a buff and click its star".
- When a favorite is removed while in the Favorites section, its box disappears at once; the section's nav count updates.
- Styles in `css/views/buffs.css` (corner star: 28px target, visible focus ring, works on the picture boxes and the mod cards).

## 2. Right-click unequips
In `views/weapon.js`: a `contextmenu` on a mod slot (slots 1-8 and the Exilus slot) that holds a mod (or riven) removes it exactly as the Remove button does (`removeSlot`), with `preventDefault()`. On an empty slot: `preventDefault()` and nothing else. The arcane slot: right-click clears the chosen arcane (as choosing "None"). Add the delegated listener once where the other weapon-view events are bound (check app.js / ui.js for how events are wired; do not add a listener per render). Mention it in the slot's title/aria text: "Right-click to remove".

## 3. Card numbers follow the rank
`cards.js` `modCard` / `effectLines` show the mod's `desc`, which is written for max rank. When a rank below max is shown (slot cards, the slot detail line "+165% Damage. -55% Accuracy..." in `views/weapon.js` ~263, collection cards if they show a rank), scale the numbers: factor = (rank + 1) / (maxRank + 1).
- Scale every number followed by `%` and every `x`/`×` multiplier value that is a stat (e.g. "+0.6x"), and flat stat numbers that equal one of the mod's effect values (mods.json effects, at max rank) such as "+1.2 Punch Through".
- Do NOT scale durations and distances (numbers followed by `s`, `sec`, `seconds`, `m`, `meters`), stack limits ("up to 2x", "stacks up to 4x", "max N stacks"), or counts. When unsure, leave the number unchanged.
- Format like the game: up to one decimal, trailing ".0" removed, keep the sign and the `%`.
- Max rank (rank null or = maxRank) shows the desc unchanged.
- Example test: Heavy Caliber (maxRank 10, "+165% Damage", "-55% Accuracy") at rank 1 shows "+30% Damage" and "-10% Accuracy"; at rank 10 the original text.
- Also: Serration (maxRank 10, +165%) at rank 5 shows +90%; a Galvanized mod's "for 20s" (or any "s" duration) stays the same at rank 0.

## Tests (selftest.js; all existing 175 must still pass)
Rank scaling: the three examples above as pure-function tests on the scaling helper (export it as a global function like the others). Right-click: removing via the same function the handler calls leaves the slot empty (test the function, not the event). Favorites: toggling via the star handler's function updates the stored list (existing helpers).

Reply with a short report (under 200 words).
