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
- Retailer links are strictly gated by product verification and program activation; see the commercial release gates below. Commission does not affect recommendation ranking.

### Isolated garment illustrations and clothing preferences
- Generic wardrobe and shopping cards use locally served, transparent, original generated illustrations. Five 4×4 WebP sheets map to every preset and candidate via `lib/garments.js`. These are not merchant photography. User-submitted photos remain unchanged; editorial photography still uses Pexels.
- A person chooses men's clothing, women's clothing or all clothing; no gender identity or gender inference. The preference filters the preset catalogue and shopping candidates and filters approved product-specific retailer offers by department. Owned pieces are never removed based on the preference. Optional age ranges are stored locally but do not determine outfit compatibility.

## Seasonal journal and commercial release gates

Nine editorial guides are available at /journal; content is in lib/articles.js. Each guide has original text, a local Pexels photo, SEO metadata, and wardrobe-specific preset links. The home page features four seasonally prioritised guides. No paid placements influence outfit ranking.

**Affiliate links:** No generic retailer/search links are shown. Add exact, reviewed product matches to `approvedOffers` in lib/affiliate.js; every offer must have itemId, provider, department, approved:true, productVerified:true, product (accurate title), and for Amazon a verified 10-character US ASIN. For other approved networks add networkApproved:true, name, and the authorised product-specific HTTPS tracking URL. Verify actual product, colour, cut, department, stock/region and referral attribution before approving. No retailer photographs or static claims about stock/pricing. Use the Amazon account's SiteStripe to verify product links and tracking ID. Add the Tansu site to Associates Central before setting NEXT_PUBLIC_AMAZON_PROPERTY_APPROVED=true and NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG; use a separate Tansu tracking ID if available. Register this site with ASOS's applicable regional programme through an approved network before adding links. The current registry is intentionally empty pending verified offers and site approval.

**Optional Google cloud accounts:** Create a Supabase project and execute supabase/schema.sql once via its SQL editor. Enable Google OAuth in Supabase/Google Cloud, register the Supabase callback and app redirect URL https://tansu-seven.vercel.app/app, set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (publishable/anon only), then redeploy. Never expose the service role key. Test two accounts, private bucket access, revision conflicts, backup and restore, sign out and guest separation before enabling publicly. Backup is explicit (save/load), not automatic sync. Old image revisions are retained privately pending a deletion/retention workflow. Account deletion and cross-user consent analytics require implementation before commercial launch. Until credentials are supplied, the app stays in guest mode and no images are transmitted to Supabase.

**Commercial hosting:** Keep Vercel for non-commercial evaluation; verify plan and switch to a commercial-eligible plan or migrate before activating monetisation. No paid infrastructure changes were made.

## Onboarding and live style switching
- First-time flow: clothing preference and aesthetic, guided selection of at least one top, bottom and shoes, then the Today outfit with immediately visible style chips and an optional best-next-purchase card.
- Changes to outfit style rerank owned items without overriding the existing weather, colour or formality eligibility rules. When there is only one valid outfit, or no strong style match, the app explains why.
- Preview the complete first-time flow without changing real wardrobe data: `/app?demo=1&setup=1`. The populated outfit demo is `/app?demo=1`.
- The purchase recommendation displays the counted number of new outfits; Buy previews clearly mark the hypothetical new piece. Merchant checkout buttons appear only for verified affiliate offers.

### Retail comparison and editorial SEO
- Today and Buy display Amazon and ASOS separately for each recommended garment, plus additional approved retailers as available. A missing verified offer has no clickable link. A pending Sovrn review example in the work wardrobe journal is labelled separately and is not an approved Buy offer.
- `approvedOffers` in `lib/affiliate.js` is a manually audited catalog. For each real product, confirm category/cut/colour, department, season, retailer product URL, stock and destination; use the real affiliate account identification. Amazon uses an exact ASIN plus a configured approved property tag. Networks require `networkApproved`, `destinationVerified`, HTTPS tracked `url` and exact `productUrl`; ASOS requires an ASOS product-page ID. Do not mark offers approved before the property and merchant are approved.
- Optional `editorialScore` and `valueScore` are reviewed comparable scores (same rubric within a retailer). Only if both scores tie, use a verified comparable earnings-per-click metric (`verifiedEpc`) to choose between equivalent offers within the same retailer. Missing commission data is not estimated. Retailer order and wardrobe-unlock ranking are independent of commission. The score is based on wardrobe and style; no sponsored placement.
- `NEXT_PUBLIC_CONTACT_EMAIL`: owner-approved public support/business email. Until set, the contact page explicitly says the mailbox is being set up; no messages are silently lost. Configure and redeploy.
- Journal topics have static, indexable URLs under `/journal/topics/<topic>`, linked from journal, articles, footer and the human-readable `/site-map`. XML `/sitemap.xml` lists all pages, topics and articles. Articles and topic pages contain BreadcrumbList JSON-LD. After domain setup, submit the XML sitemap in Google Search Console and Bing Webmaster Tools; crawling/indexing is not guaranteed.
