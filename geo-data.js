/**
 * KURUWITA GEO-PORTAL — source data
 * ----------------------------------------------------------------
 * Coordinates below are compiled from published, citable sources
 * (English Wikipedia / Wikidata articles for each site, cross-checked
 * against Mapcarta/GeoNames listings) — NOT field-surveyed by GPS.
 * That is normal for a first-pass village geoportal, but it is a
 * limitation worth stating out loud: precision is "which hillside",
 * not "which doorway". Swap in your own GPS points, a drone/GNSS
 * survey, or Grama Niladhari boundary data to sharpen this later.
 *
 * category values map to the layer toggles in geoportal.html:
 *   "core"     — village core / administrative reference point
 *   "nature"   — waterways & natural landmarks
 *   "heritage" — temples, caves, pilgrim-route heritage sites
 */

const KURUWITA_POINTS = [
  {
    id: "town-centre",
    category: "core",
    name: "Kuruwita Town Centre",
    lat: 6.8218,
    lng: 80.3615,
    blurb: "The town junction on the Colombo–Ratnapura road, 87 km from Colombo and about 13 km north of Ratnapura. Historically served by the narrow-gauge Sabaragamuwa Railway.",
    source: "en.wikipedia.org/wiki/Kuruwita"
  },
  {
    id: "bopath-ella",
    category: "nature",
    name: "Bopath Ella Falls",
    lat: 6.8000,
    lng: 80.3667,
    blurb: "A 30 m waterfall on the Kuru Ganga, in Agalwatte village. Its outline widens into the shape of a Bo (sacred fig) leaf — the source of both its name and Kuruwita's best-known image.",
    source: "en.wikipedia.org/wiki/Bopath_Ella_Falls"
  },
  {
    id: "delgamuwa-vihara",
    category: "heritage",
    name: "Delgamuwa Raja Maha Vihara",
    lat: 6.775861,
    lng: 80.356333,
    blurb: "The temple that sheltered the Sacred Tooth Relic during the Portuguese period, hidden in a kurahan grinding stone still kept on the premises today. A protected archaeological site.",
    source: "en.wikipedia.org/wiki/Delgamuwa_Raja_Maha_Vihara"
  },
  {
    id: "abhayathilakarathnaramaya",
    category: "heritage",
    name: "Abhayathilakarathnaramaya (Kuruvita Purana Vihara)",
    lat: 6.778111,
    lng: 80.366778,
    blurb: "An ancient temple on the Kuruwita–Erathna road — the old pilgrim route toward Sri Pada (Adam's Peak).",
    source: "en.wikipedia.org/wiki/Abhayathilakarathnaramaya"
  },
  {
    id: "batatotalena",
    category: "heritage",
    name: "Batatotalena Cave (Diva Guhava)",
    lat: 6.8000,
    lng: 80.3667,
    blurb: "A cave on the old Erathna pilgrim road, traditionally identified as the Diva Guhava of the Mahavamsa — one of the places the Buddha is said to have rested on his third visit to Sri Lanka. Roughly 8 km from town; coordinates here are approximate.",
    source: "en.wikipedia.org/wiki/Batatotalena_Cave"
  }
];

/** Kuru Ganga — indicative course through Kuruwita (not a surveyed centreline). */
const KURU_GANGA_LINE = {
  category: "nature",
  name: "Kuru Ganga",
  blurb: "The river that carves Bopath Ella, irrigates the paddy of Udakada and Kuruwita, and gives up gem-bearing gravel before joining the Kalu Ganga.",
  coords: [
    [6.8085, 80.3705],
    [6.8000, 80.3667],
    [6.7940, 80.3630],
    [6.7880, 80.3590],
    [6.7830, 80.3565]
  ]
};

const LAYER_META = {
  core:     { label: "Village Core",           color: "#C8932F" },
  nature:   { label: "Nature & Waterways",      color: "#2B6672" },
  heritage: { label: "Heritage & Pilgrim Sites", color: "#A65330" }
};
