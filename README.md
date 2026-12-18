# Ten Ten Team – Website

Website des Design Studios Ten Ten Team, umgesetzt mit [Astro](https://astro.build) nach dem Figma-Entwurf „TTT Bildfokus – reduziert“.

## Entwicklung

```bash
npm install
npm run dev       # http://localhost:4321/Website/
npm run build     # statische Seite nach dist/
npm run preview
```

## Struktur

| Pfad | Inhalt |
|---|---|
| `src/content/projekte/*.md` | Projekte (Headline, Titel, Auftraggeber, Arbeitsfeld, Jahr, Rang, Layout, Bilder, Credits) |
| `src/content/studio.json` | Info-Overlay: Adresse, Team, Studiotext, Auftraggeber-Liste |
| `src/content.config.ts` | Datenmodell (Schema) |
| `src/styles/tokens.css` | Design-Tokens aus Figma |
| `src/components/` | Slider (Top Ten), Grid (Top Tausend), Tabelle, InfoNav, ProjektSeite (Layouts A–D2) |
| `public/fonts/` | Webfonts (siehe README dort) |
| `public/ui/` | Icons aus Figma |
| `docs/figma-analyse.md` | Analyse des Entwurfs, offene Punkte |

### Projekt anlegen
Neue Datei in `src/content/projekte/` (Präfix = Sortierung, z. B. `21-name.md`). `rang: 1–10` setzt ein Projekt in die Top Ten. `src` an Bildern weglassen → Platzhalter.

## Veröffentlichen (GitHub Pages)
1. Repo öffentlich stellen (Settings → General → Change visibility)
2. Settings → Pages → Source: **GitHub Actions**
3. Push auf `main` startet `.github/workflows/deploy.yml`

URL: https://ten-ten-team.github.io/Website/
