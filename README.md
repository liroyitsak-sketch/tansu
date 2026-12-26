# Tansu — Stop staring at your closet.

An editorial, mobile-first wardrobe and outfit planner. The free recommendation system is deterministic, not AI. Existing Tansu wardrobes are read from the original localStorage key.

## Run
Node 20+.
```sh
npm ci
npm test
npm run dev
npm run build
npm start
```

Pages: landing (/), app (/app), /app?demo=1 (non-persistent sample), /privacy, /terms, /cookies, /affiliate-disclosure. App navigation: Home, Today, Buy; wardrobe editing via Add pieces.

## Environment (Vercel)
Copy .env.example to .env.local. Never commit secret values.
- NEXT_PUBLIC_SITE_URL: canonical origin.
- NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG: approved Amazon Associates US tracking tag. Without it, retailer searches are untagged.
- PEXELS_API_KEY: server-only; optional Pexels search route. Do not reuse the previously exposed key; revoke/rotate it in Pexels.
- OPENAI_API_KEY, OPENAI_MODEL: server-side only.
- STYLIST_ENABLED=false and STYLIST_ACCESS_TOKEN: private development gate; do not publish as a customer auth mechanism. Production Premium needs authentication, entitlement, rate limiting, usage limits and billing.

## Product rules
Outfit combinations use unique garment IDs, compatible colour pairs, occasion minimum formality, top/bottom gap <=1, shoe/bottom gap <=2, weather seasons. Beach forces warm; cold requires season-appropriate outerwear if any is owned. Mild optionally adds outerwear. Worn score uses distinct outfits across eligible occasions in the selected weather divided by number of pieces. Buy performs a set difference between pre- and post-addition valid combinations and shows examples. Candidate garments are generic concepts, not verified products or prices; retailer search links do not claim exact availability. Rankings ignore commissions.

Photos are resized and stored in IndexedDB, not analytics. LocalStorage stores wardrobe metadata, preferences, events (only with consent), stars, and daily outfit logs. Older data-URL photos remain readable. There is no sync or account backend yet. Free wardrobe is currently not artificially restricted. Sample mode is not saved. One star per saved real photo; monthly reset; proposed 10-star 15% reward remains unavailable until commercial agreement. No cash value. Streak is based on outfit logging.

## Photography
Landing editorial Pexels sources: https://www.pexels.com/photo/clothes-hanging-on-a-clothing-rack-8581406/ and https://www.pexels.com/photo/woman-wearing-coat-on-a-street-19243492/. Stock imagery is illustrative; wardrobe placeholders use clearly labeled curated examples where available or original drawn garment icons to avoid passing off an unrelated stock image as an owned item. Personal outfit photos come from user uploads. Pexels search endpoint is optional and should only be used after reviewing image relevance and rights.

## Launch checklist
- Connect existing GitHub repository to Vercel; select Next.js, repository root, production branch main.
- Set canonical domain and DNS, verify SSL, sitemap and indexability.
- Rotate previously exposed Pexels credential, configure server-only replacement; review photo rights.
- Approve Amazon Associates use of site + correct country tracking tag; add verified individual product links from approved feeds; support Rakuten, Awin, CJ via per-candidate link mapping.
- Confirm affiliate and cookie language, entity/contact, jurisdiction and data retention with counsel before launch.
- Define Premium price; implement Supabase authentication, payment and entitlements; enable gated AI only after security and cost review.
- Activate 15% reward only after a signed retailer agreement; provide redemption terms.
- Connect first-party consent-aware analytics backend (local event log is currently an integration stub).
- Test real mobile photo uploads, browser storage limits, location permission, PWA installation, offline reload, screen reader, WCAG AA, Lighthouse 90+ and all external links using the deployed URL.

## Research
Whering: daily outfit suggestions and shuffle reduce decision overhead; Acloset: weather/occasion and easy uploads. Tansu focuses on a fast first outfit and interpretable wardrobe purchase impact rather than copying either app's interface. The design is original.

Style inspiration stock photo IDs (Pexels): 37435838, 27496865, 31899376, 16238583, 23531833, 37166938, 8194643. Images are illustrative editorial references, not endorsements or products available for purchase.
Generic reference garment Pexels photos: 4109798 (denim), 28576622 (white shirt), 27609337 (loafers), clearly marked Example. All curated images are stored locally as optimized WebP for reliable loading. Newsreader is self-hosted via the OFL-licensed package.

### Visual wardrobe and style memory (December 2026)
- `lib/catalog.js` is the expandable generic wardrobe catalogue. Each reference image is a reviewed, locally optimised Pexels photo. Visual assets are illustrative, never retailer listings; missing photos use the drawn silhouette. Sources are recorded as the Pexels photo ID: https://www.pexels.com/photo/{id}/. User uploads take precedence.
- `lib/recipes.js` holds 42 original classic and seasonal outfit formulas influenced by Vogue's capsule wardrobe, MR PORTER, Who What Wear and GQ. The recipes rank valid looks; they never create an outfit with unowned garments. Style, classic/balanced/trend preference and colour feedback persist locally. Seasonal trends are curated, not an automatic/scraped fashion feed.
- Retailer search currently supports Amazon and ASOS. To earn Amazon commissions, add this site to Associates Central, create a Tansu-specific tracking ID, and set `NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG` in Vercel, then redeploy. ASOS affiliate approval depends on regional program; populate `approvedLinks` in `lib/affiliate.js` with authorised deep links (Awin/Rakuten/CJ supported). No unapproved tracking IDs or claims of live prices/stock. Prefer approved product feeds for direct SKUs once accounts are enabled; commission does not affect recommendation rank.

### Isolated garment illustrations and clothing preferences
- Generic wardrobe and shopping cards use locally served, transparent, original generated illustrations. Five 4×4 WebP sheets map to every preset and candidate via `lib/garments.js`. These are not merchant photography. User-submitted photos remain unchanged; editorial photography still uses Pexels.
- A person chooses men's clothing, women's clothing or all clothing; no gender identity or gender inference. The preference filters the preset catalogue and shopping candidates and adds the appropriate department to retailer search queries. Owned pieces are never removed based on the preference. Optional age ranges are stored locally but do not determine outfit compatibility.
