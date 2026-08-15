# Kuruwita — A Web-Based Geo-Platform for Village Identity

Built for **PL1106: Communication Technologies**, Assignment 2, Dept. of Town & Country
Planning, University of Moratuwa.

## What's here

| File | Purpose |
|---|---|
| `index.html` | Home — village intro, the "River / Stone / Gem / Path" chapter structure |
| `about.html` | History & culture: prehistory, Delgamuwa Vihara & the Tooth Relic, gem economy, the Sri Pada pilgrim trail |
| `explore.html` | Card gallery of six landmarks, each linked to the Geo-Portal |
| `geoportal.html` | **The Geo-Portal** — interactive Leaflet.js map, layer toggles, coordinate lookup, GeoJSON export |
| `community.html` | Guestbook, feedback form, social share buttons |
| `css/style.css` | Shared design system (one stylesheet, all pages) |
| `js/geo-data.js` | The actual geospatial dataset — edit this to add/change landmarks |
| `js/geoportal.js` | Leaflet map logic: markers, layers, basemaps, GeoJSON export, locate-me |
| `js/main.js` | Nav menu, footer year, guestbook demo, share buttons |

## Tools & free services used (for Criterion 1)

- **Leaflet.js** — open-source JS mapping library, no account or API key.
- **OpenStreetMap** & **OpenTopoMap** tile servers — free basemaps, no key.
- **GeoJSON** — the open standard the "download data" buttons export.
- **Google Fonts** (Fraunces / IBM Plex Sans / IBM Plex Mono) — free web fonts.
- **Wikimedia Commons** — freely-licensed photographs (credited on each image).
- Hosting: any static host works — GitHub Pages and Netlify are both free (see below).

## Data sources

Landmark facts and coordinates were compiled from English Wikipedia / Wikidata articles
for each site (Kuruwita, Bopath Ella Falls, Delgamuwa Raja Maha Vihara,
Abhayathilakarathnaramaya, Batatotalena Cave), cross-checked against Mapcarta/GeoNames.
Full citation notes are in the comment block at the top of `js/geo-data.js`. These are
**literature coordinates, not a GPS/GNSS field survey** — accurate enough to place a
marker on the right hillside, not a surveyed boundary. That's worth saying plainly if
asked about it, rather than presenting the map as more precise than it is.

Photos are hotlinked from Wikimedia Commons and credited in-page; swap them for your own
photography whenever you can — it will make the site (and your interview) stronger.

## Make it actually yours before you submit

This scaffold gets you a working structure fast, but the assignment is graded on
**original contribution**, and you'll be asked to speak to what you built. Before
submitting:

1. **Add your own photos.** Nothing beats real pictures of Kuruwita you or your family
   have taken — replace the Wikimedia hotlinks in `index.html`, `about.html`, and
   `explore.html`.
2. **Add what only a resident would know** — a shop, a festival, a family's memory of
   the place. The "Community" and "About" pages have room built in for exactly this.
3. **Read through `js/geo-data.js` and `js/geoportal.js`** until you could explain, in
   your own words, how a marker goes from that data file onto the map, and how the
   "Export GeoJSON" button actually builds a file in the browser. That's the part an
   interviewer is most likely to probe.
4. **Replace the placeholder email** in `community.html` (`kuruwita.geoportal@example.com`)
   with a real address if you want the feedback form to reach you.

## Hosting it for free (you need a URL to submit)

**Option A — Netlify Drop (fastest, no account needed for a first look):**
Go to https://app.netlify.com/drop and drag the whole project folder in. It gives you a
live URL immediately (create a free account to keep it permanently).

**Option B — GitHub Pages (free, keeps a portfolio-worthy repo):**
1. Create a new GitHub repository and upload this folder's contents.
2. Repo **Settings → Pages → Source**, pick the `main` branch, save.
3. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

Either way — submit that URL **and** the ZIP of this folder, per the assignment brief.

## Running it locally before you host it

Just open `index.html` in a browser — the map needs an internet connection to load map
tiles and fonts, but no build step or server is required. (If your browser blocks the
Leaflet map from a `file://` path, run a tiny local server instead, e.g.
`python3 -m http.server` from this folder, then visit `http://localhost:8000`.)
