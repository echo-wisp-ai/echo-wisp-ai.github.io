// GitHub Pages shell (echo-wisp-ai.github.io/scrapyard/): mount the game,
// hand it the sprite sheets (embedded data URIs, see assets.js), and
// bridge saving to localStorage — one yard per browser, no server.
import { GAME_HTML, initGame } from "./game.js";
import { ASSETS } from "./assets.js";

const SAVE_KEY = "scrapyard-conveyor-game:save";

const bridge = {
  // Returns { version, state, updatedAt } or null. A stored value that
  // cannot be parsed is handed back as-is so the game itself reports it
  // as corrupt and starts a fresh yard, instead of failing silently here.
  load: async () => {
    let raw;
    try { raw = localStorage.getItem(SAVE_KEY); } catch { return null; }
    if (!raw) return null;
    try {
      const row = JSON.parse(raw);
      if (row && typeof row.state === "string") {
        return { version: row.version, state: row.state, updatedAt: row.updatedAt || null };
      }
    } catch { /* fall through: corrupt */ }
    return { version: 0, state: raw, updatedAt: null };
  },
  // Synchronous write before returning, so the autosave on pagehide /
  // tab-hide really lands. Throws on quota/private-mode refusal; the
  // game catches that and says the save failed.
  save: async (version, state) => {
    const updatedAt = Date.now();
    localStorage.setItem(SAVE_KEY, JSON.stringify({ version, state, updatedAt }));
    return { updatedAt };
  },
  remove: async () => {
    localStorage.removeItem(SAVE_KEY);
    return { deleted: true };
  },
};

const host = document.getElementById("app");
host.innerHTML = GAME_HTML;
initGame({
  assets: ASSETS,
  bridge,
});
