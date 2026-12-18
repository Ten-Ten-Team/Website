# Figma-Analyse: „TTT Bildfokus – reduziert“

Quelle: Figma-Datei `JS6OimdOdIN8mDbyNyRVai`, Seite „Page 1“ (Stand 18.12.2026).

## 1. Ansichten

### Startseite (3 Ansichten, umschaltbar über View-Switcher oben rechts)
| Ansicht | Figma-Frame | Beschreibung |
|---|---|---|
| **Top Ten** | `1:2` Startseite — Slider | Vollbild-Slider, 10 (+2) Slides, Pfeile links/rechts, Zähler „1/10“ |
| **Top Tausend** | `2:2` Startseite — Grid | Bildraster 5 Spalten × n Zeilen (288×450), 20 Projekte, Top-Ten-Marker mit Rang |
| **Tabellarisch** | `2:22` Startseite — Liste | Liste: Headline (kursiv, Display), Projekttitel, → Auftraggeber, Arbeitsfeld, Jahr, Rang; sortierbar nach Auftraggeber*in / Arbeitsfeld / Jahr |

### Globale Elemente
- **Info-Overlay-Nav** (`32:4` geschlossen / `32:5` offen): Fußleiste „Ten Ten Team · Design Studio · (i)“. Offen: Adresse, Kontakt, Team, Studiotext, Auftraggeber-Liste, Newsletter.
- **View-Switcher** (`303:238`): 3 Zustände (Top Ten / Top Tausend / Tabellarisch), aktiv = rot.
- **Slide-Nav links/rechts** (`115:60`, `115:63`): Idle/Hover.
- **Schließen-Button** (`266:101`).

### Projektseiten (als Overlay über Startseite, Raster 12×8) – Section `339:379`
| Layout | Frame | Inhalt |
|---|---|---|
| A Minimal | `339:384` | Ein Bild + Eckdaten |
| B Bild + Text | `339:395` | Bild(er) + Eckdaten-Leiste |
| C Mosaik | `339:414` | Mehrere Bilder im Mosaik |
| D Case Study | `339:460` / `358:419` | Scrollbar: Hero, Headline, Eckdaten, Bildpaare, Fließtext, Bildreihe, Credits |
| D2 Case Study (offenes Grid) | `371:448` / `371:540` | Variante von D |

### Mobil (iPhone 17, 402×874) – Section `381:466`
Top Ten als vertikaler Feed, Top Tausend, Tabellarisch, Info-Overlay, Overlays A–D2.

Frames mit Präfix „ALT ·“ = ältere Varianten, nicht umsetzen (zu bestätigen).

## 2. Datenmodell (abgeleitet, Stand nach Feedback 18.12.)

Top Tausend = Bildpool: alle Bilder aller Projekte (Titelbild + Bilder), bei jedem Besuch
zufällig gemischt, Masonry-Spalten, Endlos-Scroll. Gleiches Projekt nicht in direkter Nachbarschaft.
Bilder aus Top-Ten-Projekten tragen die Rangnummer.

```yaml
Projekt:
  slug: string                 # URL, z. B. theater-konstanz-spielzeit-25-26
  typ: case-study | projekt    # Case Study = länger, mit Fließtext (Layout D/D2); Projekt = einfach (A/B/C)
  headline: string             # Pflicht für beide Typen (Tabelle); auf der Projektseite nur bei Case Study
  # headline-Beispiel:            # „Spielzeitkampagne für das wichtigste Theater im Siegerland“
  titel: string                # kursiv, z. B. „Spielzeit 25/26“
  auftraggeber: string         # „Theater Konstanz“ (mit → Pfeil)
  arbeitsfeld: string          # „Kampagne“, „Editorial Design“, „Kampagne für Kunst & Kultur“
  jahr: number                 # 2025
  # Top Ten: kein Feld im Projekt, sondern händische Liste src/content/top-ten.json
  # (10 Slugs in Rang-Reihenfolge, nur Case Studies; Build bricht sonst ab)
  layout: A | B | C | D | D2   # Projektseiten-Variante
  titelbild: Bild              # für Slider + Grid
  bilder: Bild[]               # Projektseite
  text: markdown               # nur Case Study (D/D2)
  credits:                     # nur Case Study
    - rolle: string            # „Konzept & Gestaltung“, „Fotografie“, „Text“
      name: string

Bild:
  datei: string
  alt: string
  fokus: string                # optional, Bildausschnitt (Hoch-/Querformat)

Studio (Info-Overlay):
  adresse, email, telefon, team: string[], text: markdown,
  auftraggeber_liste: string[], newsletter_link: string
```

Offen: Ist „Arbeitsfeld“ eine feste Liste (Filter) oder Freitext? Unterschiedliche Schreibweisen im Entwurf („Kampagne“ vs. „Kampagne für Kunst & Kultur“).

## 3. Design-Specs

### Schriften
| Stil | Soll (Frame `350:416`) | Ist (Figma-Variable) |
|---|---|---|
| Text/Standard | ABC Diatype Regular 26,25/30 | ABC Diatype Regular **22**/30 |
| Text/Standard Kursiv | ABC Diatype Italic 26,25/30 | ABC Diatype Italic **22**/30 |
| Text/Auftraggeber | **Kéroïne** 26,25 | **ABC Diatype** Regular 22/30 |
| Text/Navigation | ABC Diatype 22,5 | ABC Diatype **18,75** |
| Text/Zähler | ABC Diatype 37,5 | – |
| Text/Titel Tabelle | ABC Diatype 45 | – (im Screenshot Serif kursiv) |
| Text/Rang | ABC Diatype 17 | ABC Diatype 17 ✓ |
| Headline/Display Leicht | Kéroïne Intense Légère 40/48 | Kéroïne Intense Légère 40/48 ✓ |

**Widersprüche klären:** Größen (22 vs. 26,25), Schrift für Auftraggeber, Titel Tabelle. Teilweise noch Platzhalterschriften (Inter, Newsreader).

### Farben (aus Screenshots, keine Farbvariablen definiert)
- Hintergrund Weiß, Text Schwarz
- Akzent Rot (aktive Ansicht)
- Overlay-Abdunklung Schwarz 75 %

### Raster
- Desktop: 1440×900, Projektseiten Raster 12×8
- Mobil: 402×874

## 4. Offene Punkte
1. **Webfont-Lizenzen** für ABC Diatype (Dinamo) und Kéroïne – Web-Lizenz vorhanden?
2. Schriftgrößen-Widersprüche (s. o.) – welche Werte gelten?
3. Farbwerte als Variablen in Figma anlegen (aktuell keine).
4. Bilder: Figma-Assets sind nicht final. Ein Ablageort für aktuelle und künftige Inhalte wird später festgelegt. Bis dahin nutzt die erste Version Platzhalter.
5. Newsletter: welcher Anbieter?
6. „ALT ·“-Frames: verwerfen?
7. Wer pflegt Inhalte? (Markdown im Repo vs. CMS)

## 5. GitHub Pages

Machbar: Entwurf ist rein statisch (keine Formulare, kein Login).

| Thema | Bewertung |
|---|---|
| Statische Seite | ✓ Slider, Grid, Liste, Overlays per HTML/CSS/JS |
| Privates Repo | Pages für private Repos nur mit GitHub Team/Enterprise; Plan der Organisation **nicht geprüft** (API hier nicht erreichbar) |
| Eigene Domain + HTTPS | ✓ unterstützt |
| Newsletter | nur als Link/Embed eines externen Anbieters |
| Inhaltspflege | Markdown/YAML im Repo; CMS (z. B. Decap) optional |
| Bildgrößen | Repo-Limit beachten (Dateien < 100 MB, Repo < 1 GB empfohlen) → Bilder optimieren (AVIF/WebP) |
| Build | Static Site Generator (z. B. Astro/Eleventy) über GitHub Actions |
