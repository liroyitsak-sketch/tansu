# Tansu — read this like you're 5

## What is this thing?

Imagine your closet, but a tiny robot lives inside it. Every morning the robot
looks at your clothes and says "wear this shirt with these pants and these
shoes." Then, once a week, the robot says "if you buy ONE more thing, I can
make you way more outfits — here's exactly what to buy."

That's the whole app. Two screens. One robot brain (which is really just math,
not magic — it counts outfit combinations).

## What's in this folder?

- `app/page.js` — the screens you see and tap
- `lib/engine.js` — the robot brain (the actual math that picks outfits)
- `package.json` — a shopping list of tools the app needs to run

You don't need to understand the code to use it. You just need to follow the
steps below, in order, like a recipe.

---

## Part 1 — See it on your own computer (5 minutes)

You need one free tool called **Node.js** installed on your computer first.

1. Go to https://nodejs.org and download the button that says "LTS." Install
   it like any other program (click Next, Next, Finish).
2. Open the folder you downloaded (this one) in a **Terminal** (Mac) or
   **Command Prompt** (Windows). Easiest way: on Mac, right-click the folder
   → "New Terminal at Folder." On Windows, type `cmd` in the folder's address
   bar and hit Enter.
3. Type this and press Enter:
   ```
   npm install
   ```
   This downloads all the tools the shopping list (`package.json`) asked for.
   Wait for it to finish (30 seconds to a few minutes).
4. Type this and press Enter:
   ```
   npm run dev
   ```
5. Open your web browser and go to: `http://localhost:3000`

You should see the app. Tap 8 items, see your outfit, see the "one thing to
buy" screen. If something looks broken, copy the red error text from the
terminal and paste it back to Claude — that's the fastest way to fix it.

---

## Part 2 — Put it on the real internet, free (15 minutes)

We'll use a free service called **Vercel**. It's built by the same people who
made the tool this app is built with (Next.js), so it just works — no config.

1. Go to https://github.com and make a free account if you don't have one.
2. Create a new empty repository (button usually says "New"). Name it
   `tansu`. Don't add a README when it asks — you already have one.
3. Back in your Terminal, inside this folder, type these one at a time:
   ```
   git init
   git add .
   git commit -m "first version"
   git branch -M main
   git remote add origin <the URL GitHub showed you after step 2>
   git push -u origin main
   ```
   (GitHub shows you that exact URL on the page right after you create the
   repository — copy-paste it in place of `<...>`.)
4. Go to https://vercel.com and sign up using your GitHub account (one
   click, no separate password).
5. Click "Add New Project," pick the `tansu` repository you just pushed,
   and click "Deploy." Don't change any settings — the defaults are correct
   for this app.
6. Wait about a minute. Vercel gives you a real web address, like
   `tansu-yourname.vercel.app`. Open it on your phone. That's it — it's
   live, on the internet, for free, forever (Vercel's free tier is genuinely
   free for a project this size).

You now have a real, working, live product. Send the link to 5 friends today.

---

## Part 3 — How this actually makes money

Right now, the "one thing to buy" screen links to a plain Google Shopping
search for that item. That already works — if someone clicks it and buys
something, you currently earn $0, because there's no affiliate account
attached yet. Here's how to fix that, cheapest and fastest first:

1. **Sign up for Amazon Associates** (free, https://affiliate-program.amazon.com).
   Approval usually takes a day or two. Once approved, they give you a
   personal tracking code (like `?tag=yourname-20`).
2. In `lib/engine.js`, find the `CANDIDATE_POOL` list near the top. Change
   each `buyUrl` to an Amazon search link with your tag added, for example:
   ```
   buyUrl: "https://www.amazon.com/s?k=beige+suede+sneakers&tag=yourname-20"
   ```
3. Push the change (`git add .`, `git commit -m "add affiliate links"`,
   `git push`) — Vercel automatically re-publishes the site within about a
   minute, every time you push. You never have to redeploy by hand.
4. Now, every time someone clicks the top recommendation and buys the item
   within 24 hours, you earn a small commission automatically. No extra code,
   no extra work.

**Realistic expectation, stated plainly (see the earlier business report):**
this alone will not make you $1,000,000. Fashion affiliate commissions
typically run somewhere between 0.5% and 15% depending on the retailer, and
you'll need real traffic (thousands of active people) before this adds up to
meaningful money. Treat this as your **first dollar**, not your business
model — the report's actual recommendation is to use this working app as
proof, then pitch the same underlying engine (the gap-fill math in
`engine.js`) to a real clothing retailer as a paid feature for their own
website. That's a sales conversation, not a coding task, and it's the part
of "the whole job" that only you can do — nobody can click "sign a $5,000/month
contract" for you.

---

## Part 4 — What to do this week, in order

1. Deploy it (Part 2) today.
2. Send it to 10 people you know. Watch whether they come back tomorrow
   without you reminding them — that's the real test, per the earlier report.
3. Sign up for Amazon Associates (Part 3) while you wait for people to try it.
4. Ask everyone who tries it one question: "would you pay $8/month for this
   telling you what to wear every day?" Write down the yes/no answers.
5. Come back to this chat with what you learned — I'll help with whatever's
   next, whether that's adding real photo upload, a login system, or drafting
   the outreach email to a retailer.
