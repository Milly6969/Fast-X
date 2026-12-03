# FAST X — GitHub Pages edition (updated icon)

A self-contained, mobile-friendly multiplication game based on FAST X v7, packaged for GitHub Pages and Android installation.

## Publish with GitHub Pages

1. Create a new **public** GitHub repository (for example `fast-x`).
2. Upload **the contents of this folder** to the repository root, keeping `icons/` as a folder. (If you download the ZIP, extract it first.)
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, **main**, **/(root)**, then **Save**.
5. Your game URL will look like `https://YOUR-USERNAME.github.io/fast-x/`.
6. Open that URL on Android Chrome. In the Chrome menu, choose **Install app** or **Add to Home screen**.

## Files

- `index.html`: FAST X v7 game.
- `manifest.webmanifest`: install identity and launcher icon settings.
- `icons/icon-maskable-512.png`: safe-area icon for launchers that crop to a shape.
- `icons/icon-192.png`, `icons/icon-512.png`: regular app icons.
- `icons/apple-touch-icon.png`: iOS home screen icon.
- `sw.js`: cache for offline play after initial successful visit.
- `.nojekyll`: prevents Jekyll processing.

## Important about saved scores

Game scores and revision history use the browser's `localStorage`. **Scores from an HTML file opened locally will not automatically carry over to the GitHub Pages URL or to a separately stored installed app.**

## Updated v3 icon

The icon artwork was scaled to an intermediate size and previewed with actual geometric Android masks. The game is still FAST X v7. PWA manifest linking and service worker registration are included.

## Final approved icon
Icon artwork is cropped from the approved left-shifted full-background image, not the earlier blurred-border icon. The circular and rounded-square examples are launcher mask previews; the package provides a single square, full-bleed source for both ordinary and maskable icons.
