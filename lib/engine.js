// ============================================================
// THIS FILE IS THE PRODUCT.
// Everything else is a screen around this logic.
//   1) Which outfits actually work, for which occasion and weather?
//   2) Which single new item would unlock the most NEW outfits?
//   3) Is this closet getting more efficient over time? (the "worn score")
// ============================================================

export const NEUTRALS = new Set([
  "white", "black", "grey", "navy", "khaki", "beige", "charcoal", "camel",
]);

export const SWATCH = {
  white: "#f5f3ee", navy: "#28344a", olive: "#6b6b47", black: "#232323",
  lightblue: "#a9c4d8", indigo: "#3b4a6b", khaki: "#c3b280", grey: "#8a8a86",
  brown: "#6e4a34", beige: "#d9c8a5", camel: "#b98a52", charcoal: "#3d3a37",
  green: "#4c5c3f",
};

export const WEATHER_OPTIONS = [
  { id: "hot", label: "Warm" },
  { id: "mild", label: "Mild" },
  { id: "cold", label: "Cold" },
];

export const OCCASIONS = [
  { id: "work", label: "Work", min: 3 },
  { id: "casual", label: "Casual", min: 1 },
  { id: "date", label: "Date", min: 2 },
  { id: "formal", label: "Formal", min: 4 },
];

export const CUTS_BY_CAT = {
  top: ["tee", "button", "sweater", "sweatshirt"],
  bottom: ["jeans", "trousers", "shorts", "cargo", "skirt"],
  shoe: ["sneaker", "boot", "heel", "sandal", "loafer"],
  outer: ["jacket", "coat", "blazer"],
};

export const STARS_TO_UNLOCK_DISCOUNT = 10;

// Browsable by aesthetic — each style also biases which color family the
// outfit engine ranks first once picked (see wardrobe.js usage). Includes
// current (2026) trending TikTok aesthetics alongside the original four.
export const STYLE_OPTIONS = [
  { id: "casual", label: "Casual", colors: ["indigo", "grey", "olive"] },
  { id: "tailored", label: "Tailored", colors: ["white", "charcoal", "navy"] },
  { id: "urban", label: "Streetwear", colors: ["black", "olive", "indigo"] },
  { id: "oldmoney", label: "Old money", colors: ["camel", "navy", "khaki"] },
  { id: "cleangirl", label: "Clean girl", colors: ["beige", "white", "grey"] },
  { id: "coastal", label: "Coastal", colors: ["lightblue", "white", "khaki"] },
  { id: "darkacademia", label: "Dark academia", colors: ["brown", "charcoal", "olive"] },
];

// `photoQuery` is the search term used to fetch a real photo for this item
// (see fetchItemPhoto). Every item still has cat/cut/color so the hand-drawn
// icon works as an instant, zero-setup fallback.
export const STYLE_CATALOG = {
  casual: [
    { id: "cas1", name: "Navy tee", cat: "top", cut: "tee", color: "navy", formality: 1, season: ["mild", "hot"], photoQuery: "navy blue t-shirt flat lay" },
    { id: "cas2", name: "Indigo jeans", cat: "bottom", cut: "jeans", color: "indigo", formality: 2, season: ["mild", "cold"], photoQuery: "blue denim jeans flat lay" },
    { id: "cas3", name: "Grey sweatshirt", cat: "top", cut: "sweatshirt", color: "grey", formality: 1, season: ["mild", "cold"], photoQuery: "grey sweatshirt flat lay" },
    { id: "cas4", name: "White sneakers", cat: "shoe", cut: "sneaker", color: "white", formality: 2, season: ["mild", "hot"], photoQuery: "white sneakers flat lay" },
    { id: "cas5", name: "Olive shorts", cat: "bottom", cut: "shorts", color: "olive", formality: 1, season: ["hot"], photoQuery: "olive green shorts flat lay" },
  ],
  tailored: [
    { id: "tai1", name: "White button shirt", cat: "top", cut: "button", color: "white", formality: 4, season: ["mild", "cold"], photoQuery: "white dress shirt flat lay" },
    { id: "tai2", name: "Charcoal trousers", cat: "bottom", cut: "trousers", color: "charcoal", formality: 4, season: ["mild", "cold"], photoQuery: "charcoal dress trousers flat lay" },
    { id: "tai3", name: "Navy blazer", cat: "outer", cut: "blazer", color: "navy", formality: 5, season: ["mild", "cold"], photoQuery: "navy blazer flat lay" },
    { id: "tai4", name: "Brown loafers", cat: "shoe", cut: "loafer", color: "brown", formality: 4, season: ["mild", "cold"], photoQuery: "brown leather loafers flat lay" },
    { id: "tai5", name: "White dress shirt", cat: "top", cut: "button", color: "white", formality: 4, season: ["hot", "mild"], photoQuery: "white oxford shirt flat lay" },
  ],
  urban: [
    { id: "urb1", name: "Black sweatshirt", cat: "top", cut: "sweatshirt", color: "black", formality: 1, season: ["mild", "cold"], photoQuery: "black hoodie flat lay" },
    { id: "urb2", name: "Olive cargo pants", cat: "bottom", cut: "cargo", color: "olive", formality: 1, season: ["mild", "hot"], photoQuery: "olive cargo pants flat lay" },
    { id: "urb3", name: "Black boots", cat: "shoe", cut: "boot", color: "black", formality: 3, season: ["mild", "cold"], photoQuery: "black combat boots flat lay" },
    { id: "urb4", name: "Indigo jacket", cat: "outer", cut: "jacket", color: "indigo", formality: 2, season: ["mild"], photoQuery: "denim jacket flat lay" },
    { id: "urb5", name: "Black cargo pants", cat: "bottom", cut: "cargo", color: "black", formality: 1, season: ["mild", "cold"], photoQuery: "black cargo pants flat lay" },
  ],
  oldmoney: [
    { id: "old1", name: "Camel sweater", cat: "top", cut: "sweater", color: "camel", formality: 3, season: ["mild", "cold"], photoQuery: "camel cashmere sweater flat lay" },
    { id: "old2", name: "Khaki trousers", cat: "bottom", cut: "trousers", color: "khaki", formality: 3, season: ["mild", "hot"], photoQuery: "khaki chino trousers flat lay" },
    { id: "old3", name: "Navy blazer", cat: "outer", cut: "blazer", color: "navy", formality: 5, season: ["mild", "cold"], photoQuery: "navy wool blazer flat lay" },
    { id: "old4", name: "Brown loafers", cat: "shoe", cut: "loafer", color: "brown", formality: 4, season: ["mild", "cold"], photoQuery: "brown penny loafers flat lay" },
    { id: "old5", name: "Cream sweater", cat: "top", cut: "sweater", color: "beige", formality: 3, season: ["mild", "cold"], photoQuery: "cream knit sweater flat lay" },
  ],
  cleangirl: [
    { id: "cln1", name: "Beige ribbed tank", cat: "top", cut: "tee", color: "beige", formality: 1, season: ["hot", "mild"], photoQuery: "beige ribbed tank top flat lay" },
    { id: "cln2", name: "White wide-leg trousers", cat: "bottom", cut: "trousers", color: "white", formality: 2, season: ["mild", "hot"], photoQuery: "white wide leg trousers flat lay" },
    { id: "cln3", name: "Oversized beige blazer", cat: "outer", cut: "blazer", color: "beige", formality: 3, season: ["mild"], photoQuery: "oversized beige blazer flat lay" },
    { id: "cln4", name: "White sneakers", cat: "shoe", cut: "sneaker", color: "white", formality: 2, season: ["mild", "hot"], photoQuery: "clean white sneakers flat lay" },
  ],
  coastal: [
    { id: "cst1", name: "White linen shirt", cat: "top", cut: "button", color: "white", formality: 2, season: ["hot", "mild"], photoQuery: "white linen shirt flat lay" },
    { id: "cst2", name: "Denim shorts", cat: "bottom", cut: "shorts", color: "indigo", formality: 1, season: ["hot"], photoQuery: "denim shorts flat lay" },
    { id: "cst3", name: "Khaki linen skirt", cat: "bottom", cut: "skirt", color: "khaki", formality: 2, season: ["hot", "mild"], photoQuery: "linen midi skirt flat lay" },
    { id: "cst4", name: "Tan sandals", cat: "shoe", cut: "sandal", color: "camel", formality: 1, season: ["hot"], photoQuery: "tan leather sandals flat lay" },
  ],
  darkacademia: [
    { id: "dka1", name: "Brown turtleneck", cat: "top", cut: "sweater", color: "brown", formality: 3, season: ["cold", "mild"], photoQuery: "brown turtleneck sweater flat lay" },
    { id: "dka2", name: "Charcoal pleated skirt", cat: "bottom", cut: "skirt", color: "charcoal", formality: 3, season: ["cold", "mild"], photoQuery: "pleated wool skirt flat lay" },
    { id: "dka3", name: "Olive wool trousers", cat: "bottom", cut: "trousers", color: "olive", formality: 3, season: ["cold", "mild"], photoQuery: "olive wool trousers flat lay" },
    { id: "dka4", name: "Brown loafers", cat: "shoe", cut: "loafer", color: "brown", formality: 4, season: ["cold", "mild"], photoQuery: "brown oxford shoes flat lay" },
  ],
};

// Items the user does NOT own. Replace `buyUrl` with real affiliate links
// once you have them — a plain retailer search link works on day one.
export const CANDIDATE_POOL = [
  { id: "c1", name: "Beige suede sneakers", cat: "shoe", cut: "sneaker", color: "beige", formality: 2, season: ["mild", "hot"], price: 78,
    buyUrl: "https://www.google.com/search?tbm=shop&q=beige+suede+sneakers", photoQuery: "beige suede sneakers flat lay" },
  { id: "c2", name: "Camel trench coat", cat: "outer", cut: "coat", color: "camel", formality: 4, season: ["cold", "mild"], price: 165,
    buyUrl: "https://www.google.com/search?tbm=shop&q=camel+trench+coat", photoQuery: "camel trench coat flat lay" },
  { id: "c3", name: "Charcoal knit sweater", cat: "top", cut: "sweater", color: "charcoal", formality: 3, season: ["cold", "mild"], price: 55,
    buyUrl: "https://www.google.com/search?tbm=shop&q=charcoal+knit+sweater", photoQuery: "charcoal knit sweater flat lay" },
  { id: "c4", name: "White linen shirt", cat: "top", cut: "button", color: "white", formality: 3, season: ["hot", "mild"], price: 48,
    buyUrl: "https://www.google.com/search?tbm=shop&q=white+linen+shirt", photoQuery: "white linen shirt flat lay" },
  { id: "c5", name: "Dark green chinos", cat: "bottom", cut: "trousers", color: "green", formality: 3, season: ["mild", "hot"], price: 62,
    buyUrl: "https://www.google.com/search?tbm=shop&q=dark+green+chinos", photoQuery: "dark green chinos flat lay" },
];

function colorsCompatible(a, b) {
  if (a === b) return true;
  if (NEUTRALS.has(a) || NEUTRALS.has(b)) return true;
  return false;
}

// ---- Real photos (optional) --------------------------------------------
// source.unsplash.com (the old no-signup random-photo service) shut down in
// June 2024, so there is no free real-photo source that needs zero setup.
// Pexels' free API is the closest thing: no cost, generous limits, and
// their license explicitly allows hotlinking with no attribution required.
// Get a free key at https://www.pexels.com/api/ and paste it below.
// Leave it blank to skip photos entirely — every catalog item already has
// a hand-drawn icon fallback, so nothing breaks without a key.
export const PEXELS_API_KEY = ""; // <-- paste your free Pexels key here

const photoCache = new Map();

// Fetches one real photo URL for a catalog item's `photoQuery`. Returns
// null on any failure (no key, rate limit, network) so callers can fall
// back to the icon without extra handling.
export async function fetchItemPhoto(photoQuery) {
  console.log("[tansu debug] PEXELS_API_KEY length:", PEXELS_API_KEY.length, "photoQuery:", photoQuery);
  if (!PEXELS_API_KEY || !photoQuery) { console.log("[tansu debug] blocked — no key or no query"); return null; }
  if (photoCache.has(photoQuery)) return photoCache.get(photoQuery);
  try {
    const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(photoQuery)}&per_page=1`, {
      headers: { Authorization: PEXELS_API_KEY },
    });
    console.log("[tansu debug] pexels response status:", res.status);
    if (!res.ok) throw new Error("pexels request failed");
    const data = await res.json();
    console.log("[tansu debug] pexels data:", data);
    const url = data?.photos?.[0]?.src?.medium || null;
    photoCache.set(photoQuery, url);
    return url;
  } catch (err) {
    console.log("[tansu debug] fetch error:", err.message);
    photoCache.set(photoQuery, null);
    return null;
  }
}

// Reads a real uploaded photo's pixels and returns the nearest named color.
export function detectDominantColor(imgEl) {
  const canvas = document.createElement("canvas");
  const size = 40;
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(imgEl, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < data.length; i += 4) { r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
  r /= n; g /= n; b /= n;
  let best = "grey", bestDist = Infinity;
  for (const [name, hex] of Object.entries(SWATCH)) {
    const cr = parseInt(hex.slice(1, 3), 16), cg = parseInt(hex.slice(3, 5), 16), cb = parseInt(hex.slice(5, 7), 16);
    const dist = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2;
    if (dist < bestDist) { bestDist = dist; best = name; }
  }
  return best;
}

// Builds every VALID outfit for a given occasion + weather.
export function buildOutfits(items, weather, occasionId, likedColors = {}) {
  const occ = OCCASIONS.find((o) => o.id === occasionId);
  const tops = items.filter((i) => i.cat === "top");
  const bottoms = items.filter((i) => i.cat === "bottom");
  const shoes = items.filter((i) => i.cat === "shoe");
  const outers = items.filter((i) => i.cat === "outer");

  const outfits = [];
  for (const top of tops) {
    for (const bottom of bottoms) {
      if (Math.abs(top.formality - bottom.formality) > 1) continue;
      if (!colorsCompatible(top.color, bottom.color)) continue;
      const avgFormality = (top.formality + bottom.formality) / 2;
      if (occ && avgFormality < occ.min - 1) continue;

      for (const shoe of shoes) {
        if (Math.abs(shoe.formality - bottom.formality) > 2) continue;
        if (!colorsCompatible(shoe.color, top.color) && !colorsCompatible(shoe.color, bottom.color)) continue;

        const needsOuter = weather === "cold";
        const outerOptions = needsOuter ? outers.filter((o) => o.season.includes(weather)) : [null, ...outers];
        const loopOuters = needsOuter ? (outerOptions.length ? outerOptions : [null]) : [null];

        for (const outer of loopOuters) {
          const seasonOk = [top, bottom, shoe].every((p) => p.season.includes(weather)) && (!outer || outer.season.includes(weather));
          if (!seasonOk) continue;

          const score =
            (likedColors[top.color] || 0) + (likedColors[bottom.color] || 0) + (likedColors[shoe.color] || 0) -
            Math.abs(top.formality - bottom.formality);

          outfits.push({
            id: `${top.id}-${bottom.id}-${shoe.id}-${outer ? outer.id : "none"}-${occasionId}`,
            top, bottom, shoe, outer, score,
          });
        }
      }
    }
  }
  return outfits.sort((a, b) => b.score - a.score);
}

function totalOutfitsAcrossOccasions(items, weather = "mild") {
  return OCCASIONS.reduce((sum, o) => sum + buildOutfits(items, weather, o.id).length, 0);
}

// For every candidate product that fits the CURRENT weather, count how many
// NEW outfits it would create across every occasion. Weather-inappropriate
// items (a trench coat in 87°F heat) are excluded before ranking, not just
// down-weighted, so "the one worth buying" never suggests something you
// couldn't wear today.
export function rankGapFillCandidates(items, weather = "mild") {
  const baseline = totalOutfitsAcrossOccasions(items, weather);
  const relevant = CANDIDATE_POOL.filter((c) => c.season.includes(weather));
  const pool = relevant.length ? relevant : CANDIDATE_POOL;
  return pool.map((candidate) => {
    const withIt = totalOutfitsAcrossOccasions([...items, candidate], weather);
    return { candidate, unlocked: withIt - baseline };
  }).sort((a, b) => b.unlocked - a.unlocked);
}

// Outfits possible per item owned — the "worn score" that should climb as
// people add gap-fill items instead of random ones.
export function wornScore(items) {
  if (!items.length) return 0;
  const total = totalOutfitsAcrossOccasions(items);
  return Math.round((total / items.length) * 10) / 10;
}

// ---- localStorage helpers (the whole "database" for this free MVP) ----
const WARDROBE_KEY = "tansu:wardrobe";
const STARS_KEY = "tansu:stars"; // array of ISO date strings

export function loadWardrobe() {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(window.localStorage.getItem(WARDROBE_KEY)) || []; } catch { return []; }
}
export function saveWardrobe(items) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(WARDROBE_KEY, JSON.stringify(items));
}

export function loadStars() {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(window.localStorage.getItem(STARS_KEY)) || []; } catch { return []; }
}
export function addStar() {
  const stars = loadStars();
  stars.push(new Date().toISOString());
  window.localStorage.setItem(STARS_KEY, JSON.stringify(stars));
  return stars;
}
export function starsThisMonth(stars) {
  const now = new Date();
  return stars.filter((s) => {
    const d = new Date(s);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
}

// Forgiving day-streak: counts consecutive calendar days with at least one
// star, starting from today OR yesterday (a one-day grace period) so the
// streak doesn't feel punishing the instant midnight passes. Research on
// habit-formation apps (Duolingo-style) shows harsh all-or-nothing streaks
// mostly delay uninstalls rather than build real habits — this version is
// deliberately softer.
export function computeStreak(stars) {
  if (!stars.length) return 0;
  const days = new Set(stars.map((s) => new Date(s).toDateString()));
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let cursor = new Date(today);
  if (!days.has(cursor.toDateString())) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(cursor.toDateString())) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// One-time "first outfit" celebration flag.
const FIRST_OUTFIT_KEY = "tansu:seenFirstOutfit";
export function hasSeenFirstOutfit() {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(FIRST_OUTFIT_KEY) === "1";
}
export function markSeenFirstOutfit() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(FIRST_OUTFIT_KEY, "1");
}
