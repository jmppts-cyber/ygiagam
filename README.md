# YGIAGAM website

Static site, no build step. Open `index.html` in a browser to preview it, or upload the whole folder to any static host.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `reactor-watch.html` | Reactor Watch |
| `privacy-reactor-watch.html` | Reactor Watch privacy policy (same text as the live Google Sites policy) |
| `pc-tower.html` | PC Tower |
| `monster-box.html` | Monster Box |
| `claudette.html` | Claudette |
| `privacy-claudette.html` | Claudette privacy policy, **DRAFT**: the highlighted CHECK items need confirming before release |
| `about.html` | About |

## Folders

- `assets/css/site.css`: all styling. Colours are CSS variables at the top (`--cyan`, `--copper` and so on).
- `assets/js/site.js`: mobile menu, scroll fade-ins, gallery lightbox and the HUD clock.
- `assets/svg/`: logo mark, project icons and HUD ring art.
- `assets/fonts/`: Rajdhani and Share Tech Mono (both SIL Open Font License), self-hosted so the site doesn't need Google Fonts.
- `img/`: your photos and screenshots, resized to WebP.

## Important: Play Store privacy URL

Reactor Watch's Play listing points to `https://sites.google.com/view/ygiagam/reactor-watch`. Keep the Google Site live until this site is hosted. Then change the privacy policy URL in Play Console to the new `privacy-reactor-watch.html` address.

## Hosting options (all free)

- **GitHub Pages**: create a repo, upload this folder's contents and turn on Pages in Settings.
- **Netlify / Cloudflare Pages**: drag and drop the folder.
- Any of these can use a custom domain later (e.g. ygiagam.com).

## Editing

The pages are plain HTML. Each project page has a `.gallery` block, so to add a photo you copy one `<button>` line and change the image path and caption.
