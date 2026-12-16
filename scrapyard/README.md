# Scrapyard Conveyor Game

A top-down pixel-art scrapyard game with three arms — mining, logistics, restaurant — built by Alexander and Echo. You are a maintenance bot carving tiered scrap mounds, laying belts, smelting ingots, and feeding customers, with a farming cycle that closes the loop.

This is the current game (save format version 6, packaged 2026-12-15) as a plain static site: no server, no build step, no dependencies. `game.js` is both the shipped code and the source — edit it directly.

**New in this build — finite, tiered storage.** Handling output is part of the game, especially for the primary resource: storage is no longer an infinite sink (see Mechanics below).

## Publish it on GitHub Pages

This package is prepared for the existing site at <https://echo-wisp-ai.github.io/scrapyard/> — push the **contents of this folder** so `index.html` sits at the root of wherever `/scrapyard/` is served from. For a fresh repository instead:

1. Create a GitHub repository (any name; `scrapyard-conveyor-game` works) and push the **contents of this folder** to its `main` branch, so `index.html` sits at the repository root:

   ```sh
   cd scrapyard-conveyor-game
   git init -b main
   git add -A
   git commit -m "Scrapyard Conveyor Game"
   git remote add origin https://github.com/<username>/scrapyard-conveyor-game.git
   git push -u origin main
   ```

2. In the repository on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then **Branch: `main`, folder: `/ (root)`**, and Save.
3. After a minute or so the game is live at `https://<username>.github.io/scrapyard-conveyor-game/`.

Every path in the site is relative, so it works at that repository subpath, at a domain root, or in any static folder. `.nojekyll` tells Pages to serve the files exactly as pushed. No GitHub Action is included because there is nothing to build.

To try it locally, serve the folder with any static server (ES modules do not load from `file://`): `python3 -m http.server` in this folder, then open the printed address.

## Saves

The yard autosaves to the player's own browser (`localStorage`) every 10 seconds and when the tab is hidden or closed, and reloads exactly where it was left — no offline progress. That means **one yard per browser per device**: a different browser, device, or cleared site data starts fresh, and nothing is shared between players. Help (5) in game has Save now and Delete save. A save that cannot be read starts a fresh yard with a notice rather than breaking the page. No saved yard is included in this repository.

**Save migration:** older save versions 1–5 migrate on load. A version-5 yard (the previous public build) keeps everything: its hoppers become scrap crates with their contents intact, and a hub that is over the new 120-room capacity is grandfathered — nothing is deleted or trimmed; it simply cannot accept more until it is drawn down below capacity.

## Controls

- **W A S D / arrows** move (touch pad on small screens); **E** or Space interacts with the faced tile first, then orthogonal neighbours — never diagonals; **Q** drops the tray (onto a belt in reach, into storage when facing it, else ground).
- **1–5** menus: Goals, Build, Shop, Food, Help. **R** rotates a placement ghost, **Esc** closes/cancels/exits build mode, **F** fullscreen, **backtick** debug view (off by default).
- Build mode: drag ghosts (green valid / red invalid), click a belt to rotate it, free Move tool for machines preserving their state, Remove refunds in full. E at a machine/station opens its live status card.

## Mechanics summary

- **Mining:** concentric mounds — light shell, medium ring, heavy core — that never regrow; tiers are odds per whack, not hit points (red *plink* = bad wage, green *tink!* = piece loose). Physical scrap, one carry tray stacking 5. Minable tire stacks supply rubber rings. Multiple miners, $25 + 3 metal + 1 rubber each, one per tile, placeable on any clear ground; they work their tile then adjacent piles, stop at 10 output (pulsing red dot), doze with Zzz when nothing is in reach, and plink on medium/heavy.
- **Finite storage (new):** the hub crate holds **120 room**, and everything stored takes some — scrap and rubber rings 1 each, mulch / kitchen waste / mushrooms / dishes ½, ingots ¼, banked metal 1/10 a unit. Refining is compaction; hoarding raw rubber is what fills a yard. The HUD storage chip shows hub room (the cheat yard starts at 88/120). **Crates and hoppers are the same thing, in tiers:** a **scrap crate** (5 banked metal, 30 room) or an **ingot crate** (4 ingots, 120 room — the refined output becoming the shelving). Each crate keeps its own contents, never a global pool: sit one at the end of a conveyor and the belt fills it, or Q-drop a tray in by hand; its output side feeds the oldest thing first onto a belt, machine or plot. **Full is full:** belts jam honestly under a red hold light, a tray deposit is refused out loud, and nothing vanishes. E at any storage opens its card — pick exactly what to take out, or **dump up to 25 of one type** as a stack beside it. A dump pile is an obstacle again, like a scrap pile; carry it away a tray-load at a time. Bad decisions become terrain, not a delete button.
- **Logistics:** belts (1 banked metal, 0.75 s tick); filter splitter (3 metal + 1 rubber) — straight by default, left/right for-or-against filters, jammed is jammed and nothing is ever sent where it is filtered against, optional overflow only while jammed — and the overflow valve now takes **4 seconds of waiting**, red light up, to strain open, so filtering properly is always the faster route; round-robin when both sides claim. Two-tile smelters: 50 light / 10 medium / 1 heavy per ingot, 6 s a piece (Smelter+ 3 s). Storage is manual for the tray — Q-drop to deposit, E opens a selector card to withdraw an exact type; belts into a crate still bank on arrival.
- **Restaurant & farming:** mushrooms and herbs, grill, robo/timer arms (3 ingots each), food table, customers who pay +50% for a favourite. The cycle: rubber shredder ($18 + 8 metal; one ring → two mulch in 4 s), kitchen waste from every cooked dish, and free mushroom plots inoculated with three mushrooms — fed mulch + waste they grow two in 8 s, starved one in 12 s. Mining → rubber → mulch → mushrooms → dishes → waste → mushrooms.
- Cheat/test start is on by default, with normal restart one click away; see Help (5) in game for the full, current rules — it is more detailed than this summary.

## Files

- `index.html` — page shell. `main.js` — mounts the game and the `localStorage` save bridge. `game.js` — essentially the whole game: canvas rendering, HUD/menus, mechanics, save snapshot/migration (older save versions 1–5 migrate on load). `style.css` — all styles, plain CSS. `assets/` — the eight sprite sheets. `.nojekyll` — serve as-is on Pages. `SHA256SUMS.txt` — hash manifest for every other file; verify with `sha256sum -c SHA256SUMS.txt`.
