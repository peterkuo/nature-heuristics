# Nature Heuristics (`nature-heuristics`)

**Live site:** https://peterkuo.github.io/nature-heuristics/  
**Public directory:** https://peterkuo.github.io/webApps/  
**Status:** `v003 · Beta`

A calm, minimal mineral-paper specimen card app featuring **1,000 verified heuristics** from evolutionary biology, biomimetic engineering, low-energy natural strategies, collective intelligence, ecology, resilience, and complex systems — including slime mold Tokyo rail networks (*Physarum polycephalum*), honeycomb minimal perimeters, Yellowstone wolf trophic cascades (with ecological nuance), mycorrhizal networks, ant pheromone routing, and Fibonacci phyllotaxis.

One card at a time. Quiet mineral sage-slate paper. Zero accounts, zero uploads, zero external runtime CDNs.

## Features

- **Minimal specimen card:** Monospace counter (`0001 / 1000`), discipline label, category pill, crisp serif title with italic scientific/mechanism name, 1–2 restrained sentences linking phenomenon to underlying heuristic, and concise citation/caveat note.
- **One-hand bottom action dock:**
  - **Draw next** — full-deck Fisher-Yates shuffle without repeats until all 1,000 cards appear, with an optional gentle wood/leaf tap sound.
  - **Explore on Google ↗** — opens a curated search query for deep diving in a new tab.
  - **Share this rule** — locks the card with a `#id` URL hash so anyone opening the link lands directly on the same specimen card.
- **Local bookmarks inside `?`:** Save favorites from the card corner, jump back, or remove with Undo strictly on this device.
- **Preferences inside `?`:** Toggle the gentle card tap sound and switch between single-language display and bilingual `EN + 繁中` mode.
- **Languages:** Full curated content in Traditional Chinese (`zh-TW`) and English (`en`), with interface controls, Help, sharing, and install guidance localized in **18 languages** (including RTL Arabic).
- **Offline & portable:** Service Worker caching with separate browser/installed update modes, plus a single-file portable `offline.html` download (`Ctrl+S` / `⌘S`).

## Keyboard Shortcuts

- `Space` / `→` / `N` — Draw next card
- `←` / `P` — Return to previous card (up to 20-step session history)
- `B` — Toggle bookmark
- `S` — Share current card
- `?` — Open / close Help & Bookmarks
- `Esc` — Close Help dialog
- `Ctrl+S` / `⌘+S` — Download offline single-file HTML

## Add to Home Screen

- **iPhone / iPad (Safari):** Open the site, tap **Share** → **Add to Home Screen** → **Add**.
- **Android (Chrome):** Open the site, tap **⋮** → **Install** or **Add to Home screen**, and follow the prompts.

Installed apps update only when you open `?` and choose **Check for updates and install**. The standalone `offline.html` file never updates itself, even when online.

## Privacy

- All bookmarks, shuffle order, language choice, and preferences stay strictly in your browser's local storage (`nature-heuristics:state:v1`).
- No login, no backend, no tracking of which cards you read or bookmark, and no external runtime fonts/scripts/CDNs.
- The live GitHub Pages site counts anonymous online page views via [GoatCounter](https://www.goatcounter.com/help/privacy) at the fixed path `/nature-heuristics/` (excluding URL parameters, `#id` fragments, offline files, and local previews).

## Development & Verification

```bash
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Using the sibling `webapp-kit`:

```bash
node ../webapp-kit/tools/stability-lint.mjs nature-heuristics --strict
node ../webapp-kit/tools/stability-smoke.mjs nature-heuristics
```

## License & Author

Licensed under the [MIT License](LICENSE).  
Created by **TaiOne** — TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.
