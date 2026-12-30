# Pravin Nagre (`PN2512`) — Portfolio Website

Personal portfolio built with **React 19** and **Vite 6**, showcasing full-stack MERN projects, 50+ custom coordinate game levels, content channels, and campus/sports highlights.

## Project Structure

```text
pravin-portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/
    │   └── pravin-profile.jpg
    ├── components/
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── ItemDetailDialog.jsx
    │   ├── Navbar.jsx
    │   ├── PortfolioCard.jsx
    │   └── SkillsAndTracks.jsx
    ├── data/
    │   └── portfolioData.js
    └── styles/
        └── index.css
```

## Run Locally in VS Code

1. Open the folder in VS Code:
   ```powershell
   code C:\Users\pravi\.gemini\antigravity\scratch\pravin-portfolio
   ```
2. Open the VS Code integrated terminal (`Ctrl + ~`) and run:
   ```powershell
   npm install
   npm run dev
   ```
3. To create a production build (`dist/`):
   ```powershell
   npm run build
   ```

## Host Online

### Option 1: Vercel (Recommended)
1. Push this project to a GitHub repository under `https://github.com/PN2512`.
2. Import the repository at `https://vercel.com/new`.
3. Keep the default Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Option 2: Netlify (Instant Drag-and-Drop or Git)
- **Drag-and-drop:** Run `npm run build`, then upload the generated `dist/` folder at `https://app.netlify.com/drop`.
- **Git deploy:** Connect your GitHub repo with build command `npm run build` and publish directory `dist`.

### Option 3: GitHub Pages
- If deploying to `https://pn2512.github.io/<repo-name>/`, set `base: "/<repo-name>/"` in `vite.config.js` before building, or use a repository named `PN2512.github.io` with `base: "/"`.
