"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { Heart, X, Sparkles, ArrowRight, ArrowLeft, Check, Camera, Star, Plus, RotateCcw, Home as HomeIcon, ShoppingBag, Flame, Share2 } from "lucide-react";
import {
  SWATCH, WEATHER_OPTIONS, OCCASIONS, CUTS_BY_CAT, STARS_TO_UNLOCK_DISCOUNT,
  STYLE_OPTIONS, STYLE_CATALOG,
  buildOutfits, rankGapFillCandidates, wornScore, detectDominantColor, fetchItemPhoto,
  loadWardrobe, saveWardrobe, loadStars, addStar, starsThisMonth,
  computeStreak, hasSeenFirstOutfit, markSeenFirstOutfit,
} from "../lib/engine";

// The Tansu mark — a single, classic clothes-hanger silhouette.
function TansuMark({ size = 24, stroke = "#2B2420" }) {
  const s = { fill: "none", stroke, strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg width={size} height={size} viewBox="0 0 90 90">
      <path d="M45 20c-6 0-11 5-11 11h6c0-2.8 2.2-5 5-5s5 2.2 5 5c0 2.5-1.5 3.8-3.8 5L15 51c-5 2.5-9 6-9 11v4h78v-4c0-5-4-8.5-9-11L46 36c-2.3-1.2-3.8-2.5-3.8-5" {...s} />
    </svg>
  );
}

// Line-drawn garment silhouettes, distinguished by BOTH category and cut.
function GarmentIcon({ cat, cut, stroke = "#fff", size = 34 }) {
  const s = { fill: "none", stroke, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" };
  if (cat === "top") {
    if (cut === "tee") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M8 4L4 7v3l2 1v9h12v-9l2-1V7l-4-3-2 2h-4z"/></svg>;
    if (cut === "sweater") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M7 4L3 7v3l2 1v9h14v-9l2-1V7l-4-3c-1 1-1.5 2-3 2s-2-1-3-2z"/></svg>;
    if (cut === "sweatshirt") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M7 4L3 7v3l2 1v9h14v-9l2-1V7l-4-3c-1 1-1.5 2-3 2s-2-1-3-2z"/><circle cx="12" cy="6.2" r="0.6" fill={stroke}/></svg>;
    return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M8 3L4 6v3l2 1v10h12V10l2-1V6l-4-3-2 2h-4z"/><line {...s} x1="12" y1="8" x2="12" y2="20"/></svg>;
  }
  if (cat === "bottom") {
    if (cut === "shorts") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M6 3h12l1 5-1 6h-4l-1-4-1 4H8l-1-6 1-5z"/></svg>;
    if (cut === "skirt") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M7 3h10l3 18H4L7 3z"/><line {...s} x1="7" y1="3" x2="17" y2="3"/></svg>;
    if (cut === "trousers") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M6 3h12l0.5 6-0.5 12h-4l-0.5-10-0.5 10H7l-0.5-12L6 3z"/></svg>;
    if (cut === "cargo") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M6 3h12l0.5 6-0.5 12h-4l-0.5-10-0.5 10H7l-0.5-12L6 3z"/><rect {...s} x="6.5" y="13" width="2.5" height="3"/><rect {...s} x="15" y="13" width="2.5" height="3"/></svg>;
    return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M6 3h12l1 6-1 12h-4l-1-9-1 9H8L7 9 6 3z"/><line {...s} x1="9" y1="7" x2="15" y2="7"/></svg>;
  }
  if (cat === "shoe") {
    if (cut === "boot") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M6 4h5v6l3 2c3 0 7 1 7 4v2H6V4z"/></svg>;
    if (cut === "heel") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M4 15c0-2 2-3 5-5l2-2 2 2c3 0 6 0 6 2v0l1 4H10l-1-2-3 2H4v-1z"/></svg>;
    if (cut === "sandal") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M3 16c0-2 2-2 5-3l3-1 3 1c3 1 7 1 7 3v1H3v-1z"/><line {...s} x1="8" y1="12" x2="8" y2="16"/><line {...s} x1="14" y1="12" x2="14" y2="16"/></svg>;
    if (cut === "loafer") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M3 17c0-3 2-4 5-6l3-3 2 2c3 0 8 1 8 5v2H3v-0z"/><line {...s} x1="9" y1="14" x2="13" y2="14"/></svg>;
    return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M3 17c0-3 2-4 5-6l3-3 2 2c3 0 8 1 8 5v2H3v-0z"/></svg>;
  }
  if (cut === "blazer") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M8 3L4 6v14h4v-9l2 9h4l2-9v9h4V6l-4-3-3 3-1-1-1 1-3-3z"/></svg>;
  if (cut === "jacket") return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M8 3L4 6v9h4v-6l1 1v9h6v-9l1-1v6h4V6l-4-3-2 2h-4z"/></svg>;
  return <svg width={size} height={size} viewBox="0 0 24 24"><path {...s} d="M8 3L4 6v14h4V10l1 1v9h6v-9l1-1v10h4V6l-4-3-2 2h-4z"/></svg>;
}

function Swatch({ color }) {
  return <span style={{ background: SWATCH[color] || "#ccc" }} className="inline-block w-3 h-3 rounded-full border border-black/10 shrink-0" />;
}

function Tile({ item, active, onClick }) {
  const [realPhoto, setRealPhoto] = useState(null);
  useEffect(() => {
    let cancelled = false;
    if (!item.photo && item.photoQuery) {
      fetchItemPhoto(item.photoQuery).then((url) => { if (!cancelled) setRealPhoto(url); });
    }
    return () => { cancelled = true; };
  }, [item.photoQuery, item.photo]);

  const photoSrc = item.photo || realPhoto;

  return (
    <button
      onClick={onClick}
      className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center gap-1.5 p-2 transition-all duration-150 ${active ? "scale-105 shadow-[0_8px_20px_-4px_rgba(43,36,32,0.4)] ring-[3px] ring-[#2B2420]" : "ring-1 ring-[#E3D9C4]"}`}
      style={{ background: photoSrc ? undefined : (SWATCH[item.color] || "#ccc") }}
    >
      {photoSrc && <img src={photoSrc} className="absolute inset-0 w-full h-full object-cover rounded-2xl" alt="" onError={() => setRealPhoto(null)} />}
      {active && <div className="absolute inset-0 rounded-2xl bg-[#2B2420]/25" />}
      {!photoSrc && <div className="relative z-10"><GarmentIcon cat={item.cat} cut={item.cut} stroke="#ffffffcc" /></div>}
      <span className="relative z-10 text-[10.5px] text-center leading-tight font-semibold px-1.5 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.88)", color: "#2B2420" }}>
        {item.name}
      </span>
      {active && (
        <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#2B2420] flex items-center justify-center shadow-md z-20">
          <Check size={15} className="text-[#FAF6EC]" strokeWidth={3} />
        </div>
      )}
    </button>
  );
}

function OutfitPiece({ item }) {
  const [realPhoto, setRealPhoto] = useState(null);
  useEffect(() => {
    let cancelled = false;
    if (!item.photo && item.photoQuery) {
      fetchItemPhoto(item.photoQuery).then((url) => { if (!cancelled) setRealPhoto(url); });
    }
    return () => { cancelled = true; };
  }, [item.photoQuery, item.photo]);

  const photoSrc = item.photo || realPhoto;

  return (
    <div className="flex items-center gap-3.5 bg-white rounded-xl p-3 border border-[#E3D9C4]">
      <div className="w-16 h-16 rounded-lg flex items-center justify-center shrink-0 relative overflow-hidden" style={{ background: photoSrc ? undefined : SWATCH[item.color] }}>
        {photoSrc && <img src={photoSrc} className="absolute inset-0 w-full h-full object-cover" alt="" onError={() => setRealPhoto(null)} />}
        {!photoSrc && <GarmentIcon cat={item.cat} cut={item.cut} stroke="#fff" size={26} />}
      </div>
      <span className="text-[15px] text-[#33302B] font-medium">{item.name}</span>
    </div>
  );
}

// Persistent bottom nav — replaces scattered text links. This single pattern
// is the most common navigation shape in successful consumer apps (a fixed
// tab bar beats ad-hoc "back" links buried in prose).
function BottomNav({ screen, setScreen }) {
  const items = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "today", label: "Today", icon: Sparkles },
    { id: "gapfill", label: "Buy", icon: ShoppingBag },
  ];
  return (
    <div className="flex border-t border-[#E3D9C4] bg-[#FAF6EC]">
      {items.map((it) => {
        const Icon = it.icon;
        const active = screen === it.id;
        return (
          <button key={it.id} onClick={() => setScreen(it.id)} className={`flex-1 flex flex-col items-center gap-0.5 py-3 ${active ? "text-[#2B2420]" : "text-[#B0A691]"}`}>
            <Icon size={18} strokeWidth={active ? 2.4 : 2} />
            <span className="text-[10.5px] font-medium">{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [screen, setScreen] = useState("onboard");
  const [wardrobe, setWardrobe] = useState([]);
  const [stars, setStars] = useState([]);
  const [weather, setWeather] = useState("mild");
  const [occasion, setOccasion] = useState("casual");
  const [likedColors, setLikedColors] = useState({});
  const [outfitIndex, setOutfitIndex] = useState(0);
  const [note, setNote] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("casual");
  const [showFirstOutfit, setShowFirstOutfit] = useState(false);
  const [shareNote, setShareNote] = useState("");

  const [pendingPhoto, setPendingPhoto] = useState(null);
  const [pendingColor, setPendingColor] = useState(null);
  const [pendingName, setPendingName] = useState("");
  const [pendingCat, setPendingCat] = useState("top");
  const [pendingCut, setPendingCut] = useState("tee");
  const fileInput = useRef(null);

  const [weatherSource, setWeatherSource] = useState("manual");
  const [autoTemp, setAutoTemp] = useState(null);
  const [weatherError, setWeatherError] = useState("");
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    const savedWardrobe = loadWardrobe();
    setStars(loadStars());
    if (savedWardrobe.length) { setWardrobe(savedWardrobe); setScreen("home"); }
  }, []);
  useEffect(() => { saveWardrobe(wardrobe); }, [wardrobe]);

  const pickStyle = (style) => {
    setSelectedStyle(style.id);
    setLikedColors((lc) => {
      const next = { ...lc };
      style.colors.forEach((c) => { next[c] = (next[c] || 0) + 2; });
      return next;
    });
  };

  const toggle = (item) => setWardrobe((w) => (w.find((i) => i.id === item.id) ? w.filter((i) => i.id !== item.id) : [...w, item]));

  const useMyWeather = () => {
    setWeatherError(""); setLocating(true);
    if (!navigator.geolocation) { setWeatherError("Location isn't available here — pick manually below."); setLocating(false); return; }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&temperature_unit=fahrenheit`);
          const data = await res.json();
          const temp = data.current.temperature_2m;
          setAutoTemp(temp);
          setWeather(temp >= 72 ? "hot" : temp <= 45 ? "cold" : "mild");
          setWeatherSource("auto");
        } catch { setWeatherError("Couldn't reach the weather service — pick manually below."); }
        finally { setLocating(false); }
      },
      () => { setWeatherError("Location permission denied — pick manually below."); setLocating(false); }
    );
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => { setPendingPhoto(ev.target.result); setPendingColor(detectDominantColor(img)); };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };
  const addPhotoItem = () => {
    if (!pendingPhoto) return;
    const finalName = pendingName.trim() || `${pendingCut} (${pendingColor || "photo"})`;
    setWardrobe((w) => [...w, { id: `photo-${Date.now()}`, name: finalName, cat: pendingCat, cut: pendingCut, color: pendingColor || "grey", formality: 3, season: ["mild", "cold", "hot"], photo: pendingPhoto }]);
    setStars(addStar());
    setNote("+1 star for a real photo — that's what makes your outfits actually yours.");
    setTimeout(() => setNote(""), 2200);
    setPendingPhoto(null); setPendingColor(null); setPendingName("");
    if (fileInput.current) fileInput.current.value = "";
  };
  const cancelPendingPhoto = () => {
    setPendingPhoto(null); setPendingColor(null); setPendingName("");
    if (fileInput.current) fileInput.current.value = "";
  };

  const outfits = useMemo(() => buildOutfits(wardrobe, weather, occasion, likedColors), [wardrobe, weather, occasion, likedColors]);
  const gapFill = useMemo(() => (wardrobe.length ? rankGapFillCandidates(wardrobe, weather) : []), [wardrobe, weather]);
  const score = useMemo(() => wornScore(wardrobe), [wardrobe]);
  const current = outfits.length ? outfits[outfitIndex % outfits.length] : null;
  const starCount = starsThisMonth(stars);
  const streak = useMemo(() => computeStreak(stars), [stars]);
  const topPick = gapFill[0];

  // First real outfit ever shown → one-time celebration, not repeated.
  useEffect(() => {
    if (screen === "today" && current && !hasSeenFirstOutfit()) {
      setShowFirstOutfit(true);
      markSeenFirstOutfit();
      const t = setTimeout(() => setShowFirstOutfit(false), 3200);
      return () => clearTimeout(t);
    }
  }, [screen, current]);

  const shareScore = async () => {
    const text = `My closet: ${wardrobe.length} pieces → ${Math.round(score * wardrobe.length)} outfits (worn score ${score}). tansu-seven.vercel.app`;
    if (navigator.share) {
      try { await navigator.share({ text }); } catch { /* user cancelled */ }
    } else {
      try { await navigator.clipboard.writeText(text); setShareNote("Copied — paste it anywhere."); setTimeout(() => setShareNote(""), 2000); } catch {}
    }
  };

  const react = (dir) => {
    if (!current) return;
    if (dir === "like") setStars(addStar());
    setLikedColors((lc) => {
      const next = { ...lc }; const delta = dir === "like" ? 1 : -1;
      [current.top.color, current.bottom.color, current.shoe.color].forEach((c) => { next[c] = (next[c] || 0) + delta; });
      return next;
    });
    setNote(dir === "like" ? "+1 star — saved, more like this." : "Got it, skipping that combo.");
    setOutfitIndex((i) => i + 1);
    setTimeout(() => setNote(""), 1400);
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[400px] bg-[#FAF6EC] rounded-[8px] shadow-[0_20px_50px_-15px_rgba(60,45,25,0.25)] overflow-hidden my-6 border border-[#E3D9C4]">

        <div className="px-7 pt-8 pb-5">
          <div className="flex items-center gap-2 mb-1">
            {screen === "onboard" && wardrobe.length > 0 && (
              <button onClick={() => setScreen("home")} className="mr-1 text-[#71675A]"><ArrowLeft size={16} /></button>
            )}
            <TansuMark size={20} />
            <p className="text-[13px] text-[#A47551] italic" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>tansu.</p>
          </div>
          <h1 className="text-[26px] leading-[1.15] text-[#2B2420] mt-1" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
            {screen === "onboard" && "Add what you own"}
            {screen === "home" && "No more closet standoffs"}
            {screen === "today" && "Today, decided for you"}
            {screen === "gapfill" && "The one that ends the most decisions"}
          </h1>
        </div>

        <div className="px-7 pb-7">

          {screen === "onboard" && (
            <>
              <div className="flex flex-col items-center py-4 mb-2">
                <TansuMark size={64} />
                <p className="text-[13px] text-[#A47551] italic mt-2" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>stop staring at your closet</p>
              </div>
              <p className="text-[14px] text-[#71675A] mb-4 leading-relaxed">Add a few pieces once — every morning after this is decided for you in seconds.</p>

              <p className="text-[12.5px] text-[#71675A] mb-2">Browse by style — this also shapes what's suggested first:</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {STYLE_OPTIONS.map((style) => (
                  <button key={style.id} onClick={() => pickStyle(style)} className={`px-3 py-1.5 rounded-full text-[12.5px] border ${selectedStyle === style.id ? "bg-[#2B2420] text-[#FAF6EC] border-[#2B2420]" : "text-[#71675A] border-[#D6CBB6]"}`}>
                    {style.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5 mb-4">
                {STYLE_CATALOG[selectedStyle].map((item) => (
                  <Tile key={item.id} item={item} active={!!wardrobe.find((i) => i.id === item.id)} onClick={() => toggle(item)} />
                ))}
              </div>

              <div className="bg-white border border-dashed border-[#D6CBB6] rounded-xl p-3 mb-2">
                <input ref={fileInput} type="file" accept="image/*" onChange={handlePhoto} className="hidden" id="photoInput" />
                {!pendingPhoto && (
                  <label htmlFor="photoInput" className="flex items-center justify-center gap-2 py-2 cursor-pointer text-[#A47551] text-[13px]">
                    <Camera size={18} /> Or add a real photo (+1 star)
                  </label>
                )}
                {pendingPhoto && (
                  <div className="flex items-center gap-2.5">
                    <img src={pendingPhoto} className="w-14 h-14 rounded-lg object-cover" alt="" />
                    <div className="flex-1">
                      <input value={pendingName} onChange={(e) => setPendingName(e.target.value)} placeholder="Name it" className="w-full text-[13px] bg-[#FFF6EA] border border-[#E3D9C4] rounded px-2.5 py-1.5 outline-none mb-1.5" />
                      <div className="flex gap-1.5">
                        <select value={pendingCat} onChange={(e) => { setPendingCat(e.target.value); setPendingCut(CUTS_BY_CAT[e.target.value][0]); }} className="text-[11.5px] bg-[#FFF6EA] border border-[#E3D9C4] rounded px-1.5 py-1">
                          {Object.keys(CUTS_BY_CAT).map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <select value={pendingCut} onChange={(e) => setPendingCut(e.target.value)} className="text-[11.5px] bg-[#FFF6EA] border border-[#E3D9C4] rounded px-1.5 py-1">
                          {CUTS_BY_CAT[pendingCat].map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <button onClick={cancelPendingPhoto} className="text-[#8A7A70] rounded px-2.5 text-[12px]">Cancel</button>
                        <button onClick={addPhotoItem} className="bg-[#2B2420] text-[#FAF6EC] rounded px-2.5 flex items-center gap-1 text-[12px]"><Plus size={13} /> Add</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {note && <p className="text-[12px] text-[#A47551] text-center italic mb-2">{note}</p>}

              {wardrobe.filter((i) => i.photo).length > 0 && (
                <div className="mb-4">
                  <p className="text-[12.5px] text-[#71675A] mb-2">Your photos ({wardrobe.filter((i) => i.photo).length}):</p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {wardrobe.filter((i) => i.photo).map((item) => (
                      <Tile key={item.id} item={item} active={true} onClick={() => toggle(item)} />
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-4">
                <span className="text-[13px] text-[#71675A]">{wardrobe.length} pieces</span>
                <button disabled={wardrobe.length < 4} onClick={() => setScreen("today")} className="flex items-center gap-1.5 bg-[#2B2420] disabled:bg-[#D6CBB6] text-[#FAF6EC] text-[13.5px] px-5 py-2.5 rounded-sm">
                  Continue <ArrowRight size={14} />
                </button>
              </div>
            </>
          )}

          {screen === "home" && (
            <>
              <div className="bg-[#2B2420] text-[#FAF6EC] rounded p-5 mb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[12.5px] text-[#C9BBA0] mb-1">Worn score</p>
                    <p className="text-[34px] leading-none" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>{score}<span className="text-[16px] text-[#C9BBA0]"> outfits / item</span></p>
                  </div>
                  <button onClick={shareScore} className="flex items-center gap-1 text-[#C9BBA0] text-[11.5px] border border-[#4A423A] rounded-full px-2.5 py-1">
                    <Share2 size={12} /> Share
                  </button>
                </div>
                <p className="text-[11.5px] text-[#A0977F] mt-2">The higher this climbs, the less time you'll spend deciding.</p>
                {shareNote && <p className="text-[11.5px] text-[#C9A876] mt-1.5">{shareNote}</p>}
              </div>

              {streak > 0 && (
                <div className="flex items-center gap-2 bg-[#F1EBDB] rounded p-3 mb-4">
                  <Flame size={17} className="text-[#A47551]" fill="#A47551" />
                  <p className="text-[13.5px] text-[#33302B]"><span className="font-semibold">{streak}-day streak</span> — wear something you own today to keep it going.</p>
                </div>
              )}

              <div className="bg-white border border-[#E3D9C4] rounded p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Star size={15} className="text-[#A47551]" fill={starCount > 0 ? "#A47551" : "none"} />
                  <p className="text-[13.5px] text-[#33302B]">{starCount} / {STARS_TO_UNLOCK_DISCOUNT} stars this month</p>
                </div>
                <div className="w-full h-2 bg-[#F1EBDB] rounded-full overflow-hidden">
                  <div className="h-full bg-[#A47551]" style={{ width: `${Math.min(100, (starCount / STARS_TO_UNLOCK_DISCOUNT) * 100)}%` }} />
                </div>
              </div>
              {topPick && (
                <div className="bg-[#F1EBDB] rounded p-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <Swatch color={topPick.candidate.color} />
                    <span className="text-[14.5px] font-medium text-[#33302B]">{topPick.candidate.name}</span>
                    <span className="ml-auto text-[13px] text-[#71675A]">{starCount >= STARS_TO_UNLOCK_DISCOUNT ? <span className="text-[#5B6E52] font-medium">15% off</span> : `$${topPick.candidate.price}`}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Sparkles size={13} className="text-[#A47551]" />
                    <span className="text-[12.5px] italic text-[#A47551]" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>Unlocks {topPick.unlocked} new outfits</span>
                  </div>
                </div>
              )}
              <button onClick={() => setScreen("onboard")} className="w-full border border-[#D6CBB6] text-[#71675A] text-[13.5px] py-2.5 rounded-sm flex items-center justify-center gap-1.5"><Camera size={14} /> Add pieces</button>
            </>
          )}

          {screen === "today" && (
            <>
              {showFirstOutfit && (
                <div className="bg-[#5B6E52] text-white rounded p-3 mb-3 flex items-center gap-2">
                  <Sparkles size={16} />
                  <p className="text-[13px] font-medium">Your first outfit — built from what you already own.</p>
                </div>
              )}
              <button onClick={useMyWeather} disabled={locating} className="w-full mb-3 flex items-center justify-center gap-1.5 py-2 rounded-full border border-[#D6CBB6] text-[#71675A] text-[12.5px] disabled:opacity-60">
                📍 {locating ? "Finding your weather…" : weatherSource === "auto" && autoTemp != null ? `${Math.round(autoTemp)}°F at your location` : "Use my current weather"}
              </button>
              {weatherError && <p className="text-[11.5px] text-[#A0523B] mb-3 text-center">{weatherError}</p>}

              <div className="flex flex-wrap gap-1.5 mb-3">
                {OCCASIONS.map((o) => (
                  <button key={o.id} onClick={() => { setOccasion(o.id); setOutfitIndex(0); }} className={`px-3 py-1.5 rounded-full text-[12.5px] border ${occasion === o.id ? "bg-[#A47551] text-white border-[#A47551]" : "text-[#71675A] border-[#D6CBB6]"}`}>{o.label}</button>
                ))}
              </div>
              <div className="flex gap-1.5 mb-5">
                {WEATHER_OPTIONS.map((w) => (
                  <button key={w.id} onClick={() => { setWeather(w.id); setWeatherSource("manual"); setOutfitIndex(0); }} className={`px-3 py-1 rounded-full text-[12px] border ${weather === w.id ? "bg-[#2B2420] text-[#FAF6EC] border-[#2B2420]" : "text-[#71675A] border-[#D6CBB6]"}`}>{w.label}</button>
                ))}
              </div>

              {!current && <div className="py-10 text-center text-[#71675A] text-[13.5px]">Nothing fits {occasion} + {weather} yet.<br /><span className="text-[#A47551]">Check "Buy" below.</span></div>}
              {current && (
                <div>
                  <div className="flex flex-col gap-2 mb-4">
                    <OutfitPiece item={current.top} />
                    <OutfitPiece item={current.bottom} />
                    <OutfitPiece item={current.shoe} />
                    {current.outer && <OutfitPiece item={current.outer} />}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => react("dislike")} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-sm border border-[#D6CBB6] text-[#71675A] text-[13px]"><X size={14} /> Not today</button>
                    <button onClick={() => react("like")} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-sm bg-[#5B6E52] text-white text-[13px]"><Heart size={14} /> Wearing this</button>
                  </div>
                  {note && <p className="text-[12px] text-[#A47551] mt-2 text-center italic">{note}</p>}
                </div>
              )}
            </>
          )}

          {screen === "gapfill" && (
            <>
              <p className="text-[14px] text-[#71675A] mb-5 leading-relaxed">Counted, not guessed — the piece that removes the most "what goes with what" guesswork.</p>
              {gapFill.slice(0, 3).map(({ candidate, unlocked }, idx) => (
                <a key={candidate.id} href={candidate.buyUrl} target="_blank" rel="noreferrer" className={`block p-4 mb-2.5 border ${idx === 0 ? "bg-[#2B2420] border-[#2B2420] text-[#FAF6EC]" : "bg-white border-[#E3D9C4] text-[#33302B]"}`}>
                  <div className="flex items-center gap-2.5">
                    <Swatch color={candidate.color} />
                    <span className="text-[14.5px]">{candidate.name}</span>
                    <span className={`ml-auto text-[13px] ${idx === 0 ? "text-[#C9A876]" : "text-[#A0977F]"}`}>${candidate.price}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    {idx === 0 && <Sparkles size={13} className="text-[#C9A876]" />}
                    <span className={`text-[12.5px] italic ${idx === 0 ? "text-[#C9A876]" : "text-[#A0977F]"}`} style={{ fontFamily: "'Newsreader', Georgia, serif" }}>Unlocks {unlocked} new outfit{unlocked === 1 ? "" : "s"}</span>
                  </div>
                </a>
              ))}
              {gapFill.length === 0 && <p className="text-[#71675A] text-[13.5px]">Add a few pieces first.</p>}
            </>
          )}
        </div>

        {screen !== "onboard" && <BottomNav screen={screen} setScreen={setScreen} />}
      </div>
    </div>
  );
}
