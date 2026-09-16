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
  bottom: ["jeans", "trousers", "shorts", "cargo"],
  shoe: ["sneaker", "boot", "heel", "sandal", "loafer"],
  outer: ["jacket", "coat", "blazer"],
};

export const STARS_TO_UNLOCK_DISCOUNT = 10;

// Browsable by aesthetic — each style also biases which color family the
// outfit engine ranks first once picked (see wardrobe.js usage).
export const STYLE_OPTIONS = [
  { id: "casual", label: "Casual", colors: ["indigo", "grey", "olive"] },
  { id: "tailored", label: "Tailored", colors: ["white", "charcoal", "navy"] },
  { id: "urban", label: "Urban", colors: ["black", "olive", "indigo"] },
  { id: "oldmoney", label: "Old money", colors: ["camel", "navy", "khaki"] },
];

export const STYLE_CATALOG = {
  casual: [
    { id: "cas1", name: "Navy tee", cat: "top", cut: "tee", color: "navy", formality: 1, season: ["mild", "hot"] },
    { id: "cas2", name: "Indigo jeans", cat: "bottom", cut: "jeans", color: "indigo", formality: 2, season: ["mild", "cold"] },
    { id: "cas3", name: "Grey sweatshirt", cat: "top", cut: "sweatshirt", color: "grey", formality: 1, season: ["mild", "cold"] },
    { id: "cas4", name: "White sneakers", cat: "shoe", cut: "sneaker", color: "white", formality: 2, season: ["mild", "hot"] },
  ],
  tailored: [
    { id: "tai1", name: "White button shirt", cat: "top", cut: "button", color: "white", formality: 4, season: ["mild", "cold"] },
    { id: "tai2", name: "Charcoal trousers", cat: "bottom", cut: "trousers", color: "charcoal", formality: 4, season: ["mild", "cold"] },
    { id: "tai3", name: "Navy blazer", cat: "outer", cut: "blazer", color: "navy", formality: 5, season: ["mild", "cold"] },
    { id: "tai4", name: "Brown loafers", cat: "shoe", cut: "loafer", color: "brown", formality: 4, season: ["mild", "cold"] },
  ],
  urban: [
    { id: "urb1", name: "Black sweatshirt", cat: "top", cut: "sweatshirt", color: "black", formality: 1, season: ["mild", "cold"] },
    { id: "urb2", name: "Olive cargo pants", cat: "bottom", cut: "cargo", color: "olive", formality: 1, season: ["mild", "hot"] },
    { id: "urb3", name: "Black boots", cat: "shoe", cut: "boot", color: "black", formality: 3, season: ["mild", "cold"] },
    { id: "urb4", name: "Indigo jacket", cat: "outer", cut: "jacket", color: "indigo", formality: 2, season: ["mild"] },
  ],
  oldmoney: [
    { id: "old1", name: "Camel sweater", cat: "top", cut: "sweater", color: "camel", formality: 3, season: ["mild", "cold"] },
    { id: "old2", name: "Khaki trousers", cat: "bottom", cut: "trousers", color: "khaki", formality: 3, season: ["mild", "hot"] },
    { id: "old3", name: "Navy blazer", cat: "outer", cut: "blazer", color: "navy", formality: 5, season: ["mild", "cold"] },
    { id: "old4", name: "Brown loafers", cat: "shoe", cut: "loafer", color: "brown", formality: 4, season: ["mild", "cold"] },
  ],
};

// Items the user does NOT own. Replace `buyUrl` with real affiliate links
// once you have them — a plain retailer search link works on day one.
export const CANDIDATE_POOL = [
  { id: "c1", name: "Beige suede sneakers", cat: "shoe", cut: "sneaker", color: "beige", formality: 2, season: ["mild", "hot"], price: 78,
    buyUrl: "https://www.google.com/search?tbm=shop&q=beige+suede+sneakers" },
  { id: "c2", name: "Camel trench coat", cat: "outer", cut: "coat", color: "camel", formality: 4, season: ["cold", "mild"], price: 165,
    buyUrl: "https://www.google.com/search?tbm=shop&q=camel+trench+coat" },
  { id: "c3", name: "Charcoal knit sweater", cat: "top", cut: "sweater", color: "charcoal", formality: 3, season: ["cold", "mild"], price: 55,
    buyUrl: "https://www.google.com/search?tbm=shop&q=charcoal+knit+sweater" },
  { id: "c4", name: "White linen shirt", cat: "top", cut: "button", color: "white", formality: 3, season: ["hot", "mild"], price: 48,
    buyUrl: "https://www.google.com/search?tbm=shop&q=white+linen+shirt" },
  { id: "c5", name: "Dark green chinos", cat: "bottom", cut: "trousers", color: "green", formality: 3, season: ["mild", "hot"], price: 62,
    buyUrl: "https://www.google.com/search?tbm=shop&q=dark+green+chinos" },
];

function colorsCompatible(a, b) {
  if (a === b) return true;
  if (NEUTRALS.has(a) || NEUTRALS.has(b)) return true;
  return false;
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

function totalOutfitsAcrossOccasions(items) {
  return OCCASIONS.reduce((sum, o) => sum + buildOutfits(items, "mild", o.id).length, 0);
}

// For every candidate product, count how many NEW outfits it would create
// across every occasion. This is the gap-fill computation.
export function rankGapFillCandidates(items) {
  const baseline = totalOutfitsAcrossOccasions(items);
  return CANDIDATE_POOL.map((candidate) => {
    const withIt = totalOutfitsAcrossOccasions([...items, candidate]);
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
