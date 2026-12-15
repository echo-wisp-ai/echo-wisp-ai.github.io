# Scrapyard Conveyor Game

A top-down pixel-art scrapyard game with three arms — mining, logistics, restaurant — built by Alexander and Echo. You are a maintenance bot carving tiered scrap mounds, laying belts, smelting ingots, and feeding customers, with a farming cycle that closes the loop.

This is the current game (save format version 5, packaged 2026-12-14) as a plain static site: no server, no build step, no dependencies. `game.js` is both the shipped code and the source — edit it directly.

## Publish it on GitHub Pages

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

## Controls

- **W A S D / arrows** move (touch pad on small screens); **E** or Space interacts with the faced tile first, then orthogonal neighbours — never diagonals; **Q** drops the tray (onto a belt in reach, into storage when facing it, else ground).
- **1–5** menus: Goals, Build, Shop, Food, Help. **R** rotates a placement ghost, **Esc** closes/cancels/exits build mode, **F** fullscreen, **backtick** debug view (off by default).
- Build mode: drag ghosts (green valid / red invalid), click a belt to rotate it, free Move tool for machines preserving their state, Remove refunds in full. E at a machine/station opens its live status card.

## Mechanics summary

- **Mining:** concentric mounds — light shell, medium ring, heavy core — that never regrow; tiers are odds per whack, not hit points (red *plink* = bad wage, green *tink!* = piece loose). Physical scrap, one carry tray stacking 5. Minable tire stacks supply rubber rings. Multiple miners, $25 + 3 metal + 1 rubber each, one per tile, placeable on any clear ground; they work their tile then adjacent piles, stop at 10 output (pulsing red dot), doze with Zzz when nothing is in reach, and plink on medium/heavy.
- **Logistics:** belts (1 banked metal, 0.75 s tick); filter splitter (3 metal + 1 rubber) — straight by default, left/right for-or-against filters, jammed is jammed and nothing is ever sent where it is filtered against, optional overflow only while jammed, round-robin when both sides claim. Hoppers (5 metal) buffer 20 mixed items, oldest out first. Two-tile smelters: 50 light / 10 medium / 1 heavy per ingot, 6 s a piece (Smelter+ 3 s). Storage is manual for the tray — Q-drop to deposit, E opens a selector card to withdraw an exact type; belts into the crate still bank on arrival.
- **Restaurant & farming:** mushrooms and herbs, grill, robo/timer arms (3 ingots each), food table, customers who pay +50% for a favourite. The cycle: rubber shredder ($18 + 8 metal; one ring → two mulch in 4 s), kitchen waste from every cooked dish, and free mushroom plots inoculated with three mushrooms — fed mulch + waste they grow two in 8 s, starved one in 12 s. Mining → rubber → mulch → mushrooms → dishes → waste → mushrooms.
- Cheat/test start is on by default, with normal restart one click away; see Help (5) in game for the full, current rules — it is more detailed than this summary.

## Files

- `index.html` — page shell. `main.js` — mounts the game and the `localStorage` save bridge. `game.js` — essentially the whole game: canvas rendering, HUD/menus, mechanics, save snapshot/migration (older save versions 1–4 migrate on load). `style.css` — all styles, plain CSS. `assets/` — the eight sprite sheets. `.nojekyll` — serve as-is on Pages. `SHA256SUMS.txt` — hash manifest for every other file; verify with `sha256sum -c SHA256SUMS.txt`.
