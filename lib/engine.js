import {garmentVisual} from "./garments.js";
import {matchesDepartment} from "./profile.js";
import {EXTRA_CATALOG, referencePhoto} from "./catalog.js";
import {bestRecipe} from "./recipes.js";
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
  burgundy:"#742c3c", green: "#4c5c3f", red:"#a7403b", pink:"#d9a1b3", purple:"#795889", yellow:"#d5b34d", orange:"#c96e38",
};

export const WEATHER_OPTIONS = [
  { id: "hot", label: "Warm" },
  { id: "mild", label: "Mild" },
  { id: "cold", label: "Cold" },
];

export const OCCASIONS = [
  { id: "work", label: "Work", min: 3 },
  { id: "casual", label: "Brunch with friends", min: 1 },
  { id: "date", label: "Dinner date", min: 3 },
  { id: "wedding", label: "Wedding guest", min: 4 },
  { id: "beach", label: "Beach day", min: 1, warm: true },
  { id: "formal", label: "Formal event", min: 4 },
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
  {id:"c6",name:"Black leather loafers",cat:"shoe",cut:"loafer",color:"black",formality:4,season:["mild","cold","hot"]},
  {id:"c7",name:"Navy tailored trousers",cat:"bottom",cut:"trousers",color:"navy",formality:4,season:["mild","cold","hot"]},
  {id:"c8",name:"White Oxford shirt",cat:"top",cut:"button",color:"white",formality:4,season:["mild","cold","hot"]},
  {id:"c9",name:"Charcoal wool coat",cat:"outer",cut:"coat",color:"charcoal",formality:4,season:["cold"]},
  {id:"c10",name:"White canvas sneakers",cat:"shoe",cut:"sneaker",color:"white",formality:2,season:["mild","hot"]},
  { id: "c1", name: "Beige sneakers", cat: "shoe", cut: "sneaker", color: "beige", formality: 2, season: ["mild", "hot"], photoQuery: "beige suede sneakers flat lay" },
  { id: "c2", name: "Camel trench coat", cat: "outer", cut: "coat", color: "camel", formality: 4, season: ["cold", "mild"], photoQuery: "camel trench coat flat lay" },
  { id: "c3", name: "Charcoal knit sweater", cat: "top", cut: "sweater", color: "charcoal", formality: 3, season: ["cold", "mild"], photoQuery: "charcoal knit sweater flat lay" },
  { id: "c4", name: "White linen shirt", cat: "top", cut: "button", color: "white", formality: 3, season: ["hot", "mild"], photoQuery: "white linen shirt flat lay" },
  { id: "c5", name: "Dark green chinos", cat: "bottom", cut: "trousers", color: "green", formality: 3, season: ["mild", "hot"], photoQuery: "dark green chinos flat lay" },
];
CANDIDATE_POOL.push(...EXTRA_CATALOG.filter(i=>!CANDIDATE_POOL.some(c=>c.cat===i.cat&&c.cut===i.cut&&c.color===i.color)));

function colorsCompatible(a, b) {
  if (a === b) return true;
  if (NEUTRALS.has(a) || NEUTRALS.has(b)) return true;
  return false;
}

const photoCache = new Map();
export async function fetchItemPhoto(query) {
  if (!query) return null;
  if (!photoCache.has(query)) photoCache.set(query, fetch('/api/photo?q='+encodeURIComponent(query)).then(r=>r.ok?r.json():null).then(d=>d?.url||null).catch(()=>null));
  return photoCache.get(query);
}

// Reads a real uploaded photo's pixels and returns the nearest named color.
export function detectDominantColor(imgEl) {
  const canvas = document.createElement("canvas");
  const size = 40;
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext("2d");
  const w=imgEl.naturalWidth||imgEl.width,h=imgEl.naturalHeight||imgEl.height;
  ctx.drawImage(imgEl,w*.2,h*.2,w*.6,h*.6,0,0,size,size);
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

// Style fit is deliberately cut-led, not just a palette suggestion.
// The requested aesthetic influences ranking but cannot manufacture owned pieces.
const STYLE_CUTS={
 casual:[["tee","sweatshirt","sweater"],["jeans","shorts"],["sneaker"]],
 tailored:[["button","sweater"],["trousers","skirt"],["loafer","heel"]],
 urban:[["sweatshirt","tee"],["cargo","jeans"],["sneaker","boot"]],
 oldmoney:[["button","sweater"],["trousers"],["loafer"]],
 cleangirl:[["tee","button","sweater"],["trousers","skirt"],["sneaker","loafer","heel"]],
 coastal:[["button","tee"],["shorts","trousers","skirt"],["sandal","sneaker","loafer"]],
 darkacademia:[["sweater","button"],["trousers","skirt"],["loafer","boot"]]
};
export function styleAffinity(look,style){
 const cuts=STYLE_CUTS[style]||STYLE_CUTS.casual;
 const items=[look.top,look.bottom,look.shoe];
 const score=items.reduce((n,item,i)=>n+(cuts[i].includes(item.cut)?(item.cut===cuts[i][0]?2:1):0),0);
 return score;
}
// Outfit identity intentionally excludes occasion: the same clothes are one look.
export function buildOutfits(items, weather, occasionId, likedColors = {}, preferences = null) {
  const occ = OCCASIONS.find(o=>o.id===occasionId);
  if (occ?.warm && weather !== "hot") return [];
  const eligible = items.filter(i=>i.season.includes(weather));
  const by = c=>eligible.filter(i=>i.cat===c);
  const outerOptions = weather==="cold" && items.some(i=>i.cat==="outer") ? by("outer") : weather==="mild" ? [null,...by("outer")] : [null];
  const outfits=[];
  for(const top of by("top")) for(const bottom of by("bottom")) {
    if(Math.abs(top.formality-bottom.formality)>1 || Math.min(top.formality,bottom.formality)<(occ?.min||1) || !colorsCompatible(top.color,bottom.color)) continue;
    for(const shoe of by("shoe")) {
      if(Math.abs(shoe.formality-bottom.formality)>2 || shoe.formality<(occ?.min||1)) continue;
      for(const outer of outerOptions) {
        const pieces=[top,bottom,shoe,outer].filter(Boolean);
        if(outer && (outer.formality<(occ?.min||1) || Math.abs(outer.formality-top.formality)>2)) continue;
        if(!pieces.every((p,i)=>pieces.slice(i+1).every(q=>colorsCompatible(p.color,q.color)))) continue;
        const id=pieces.map(p=>p.id).join("|");
        const score=pieces.reduce((s,p)=>s+(likedColors[p.color]||0),0)-Math.abs(top.formality-bottom.formality);
        const look={id,top,bottom,shoe,outer,score};
        if(preferences){const {recipe,bonus}=bestRecipe(look,preferences);look.recipe=recipe;look.styleFit=styleAffinity(look,preferences.style);look.styleMatched=Boolean(recipe?.styles.includes(preferences.style)||look.styleFit>=5);look.score+=bonus+look.styleFit*3+pieces.filter(p=>STYLE_OPTIONS.find(s=>s.id===preferences.style)?.colors.includes(p.color)).length*.5;}
        outfits.push(look);
      }
    }
  }
  return outfits.sort((a,b)=>b.score-a.score || a.id.localeCompare(b.id));
}
export function uniqueOutfits(items, weather="mild") {
  const all=new Map();
  for(const look of buildOutfits(items,weather,"casual")) all.set(look.id,look);
  return all;
}
export function rankGapFillCandidates(items, weather="mild", department="all", preferences=null) {
  const baseline=uniqueOutfits(items,weather);
  const seen=new Set();
  return CANDIDATE_POOL.filter(c=>matchesDepartment(c,department) && c.season.includes(weather) && !items.some(i=>i.cat===c.cat && i.cut===c.cut && i.color===c.color)).filter(c=>{const k=[c.cat,c.cut,c.color,c.formality].join("|");if(seen.has(k))return false;seen.add(k);return true}).map(candidate=>{
    const added=[...uniqueOutfits([...items,candidate],weather).values()].filter(o=>!baseline.has(o.id));
    const ranked=preferences?added.map(o=>({o,score:styleAffinity(o,preferences.style)*3+bestRecipe(o,preferences).bonus})).sort((a,b)=>b.score-a.score):added.map(o=>({o,score:0}));
    return {candidate,unlocked:added.length,examples:ranked.slice(0,3).map(x=>x.o),styleScore:ranked[0]?.score??0,baseline:baseline.size};
  }).filter(x=>x.unlocked>0).sort((a,b)=>b.unlocked-a.unlocked || b.styleScore-a.styleScore || Number(Boolean(garmentVisual(b.candidate)))-Number(Boolean(garmentVisual(a.candidate))) || a.candidate.id.localeCompare(b.candidate.id));
}
export function wornScore(items,weather="mild") {return items.length? Math.round(uniqueOutfits(items,weather).size/items.length*10)/10:0;}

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

