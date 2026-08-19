# HabitFlow — Offline-First Progressive Web App

HabitFlow is a privacy-focused Progressive Web App (PWA) designed to help users create, track, and maintain daily habits.

The project was developed using an **AI-Driven Development workflow** and uses standard web technologies to keep the application lightweight, maintainable, and easy to deploy.

## Project Overview

HabitFlow allows users to:

- Create habits
- Edit habits
- Complete habits each day
- Archive habits
- Track current and best streaks
- View progress and insights
- Export and import habit data
- Use the application offline
- Install the application as a PWA
- Switch between light and dark themes

Habit data is stored locally in the browser using **IndexedDB**, so the application does not require an account, cloud database, analytics service, or external API.

## Technologies Used

- Semantic HTML5
- Standard CSS3
- Vanilla JavaScript
- IndexedDB
- Web App Manifest
- Service Worker
- PNG PWA icons
- Git and GitHub
- VS Code
- MCP tools for AI-assisted development
- Vercel for HTTPS hosting

## PWA Requirements

HabitFlow includes all of the core files required for a Progressive Web App:

| File | Purpose |
|------|---------|
| `manifest.json` | Defines the PWA name, appearance, installation behavior, and icons |
| `sw.js` | Provides service-worker registration and offline caching |
| `icon-192.png` | Required 192×192 PWA icon (maskable) |
| `icon-512.png` | Required 512×512 PWA icon (maskable) |
| `icon-180.png` | Apple touch icon (iOS home screen) |

The application is designed to be hosted over HTTPS so that PWA features such as service workers and installation can operate correctly.

## Main Project Files

```text
HabitFlow-PWA/
│
├── AGENTS.md
├── SKILL.md
├── README.md
├── Research.md
├── .gitignore
│
├── index.html
├── styles.css
├── app.js
│
├── manifest.json
├── sw.js
├── icon-180.png
├── icon-192.png
└── icon-512.png
```

## Running Locally

This is a static PWA with no build step and no backend, but it must be served over HTTP(S) — not opened directly as a `file://` URL — because Service Workers require a proper origin.

**Option A — VS Code Live Server (easiest)**
1. Open the project folder in VS Code.
2. Install the "Live Server" extension if you don't already have it.
3. Right-click `index.html` → **Open with Live Server**.
4. The app opens at a local address such as `http://127.0.0.1:5500`.

**Option B — Node's built-in static server**
```bash
npx serve .
```
Then open the printed local URL (e.g. `http://localhost:3000`) in your browser.

**Option C — Python**
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Testing the PWA Features

1. Open the app in Chrome and open DevTools → **Application** tab.
2. Under **Manifest**, confirm the name, icons, and theme colors load with no errors.
3. Under **Service Workers**, confirm `sw.js` shows as "activated and running."
4. Reload with the **Offline** checkbox enabled (Network tab) to confirm the app still loads.
5. Use the install icon in the browser address bar (or DevTools → Application → Manifest → "Add to home screen") to test installability.
6. Create a habit, refresh the page, and confirm it persists (IndexedDB).

## Deploying (Vercel example)

1. Push this project to a public GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the GitHub repo.
3. Framework preset: **Other** (no build command needed — it's static files).
4. Deploy. Vercel automatically serves the project over HTTPS.
5. Visit the deployed URL and re-run the DevTools checks above to confirm the manifest, service worker, and installability all work in production.

*(Netlify and Cloudflare Pages work the same way: point them at the repo root with no build command.)*