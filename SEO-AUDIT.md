# SEO / AEO / GEO Audit — Brainfy Languages AI

_Audited & implemented 2026-09-15. Live app: https://brainfy-languages-ai.vercel.app_

## The one fact that shapes everything

**Brainfy Languages AI is a login-gated single-page app.** Every route except
`/privacy` and `/terms` requires sign-in and is client-rendered, so there is no
public marketing content — no landing page, product page, pricing page,
use-cases, blog, comparisons, or FAQs. Search engines and AI answer engines can
only see: the pre-render `<head>` (title, description, OG, structured data), the
two legal pages, `robots.txt`, `sitemap.xml`, and `llms.txt`.

This is decisive: the **technical + entity** foundation is fully addressable and
now implemented. The **content-driven** half of SEO/AEO/GEO (keyword→page maps,
topical authority, information gain, comparison content, citable articles) has
**nothing to operate on until a public marketing surface exists.** No amount of
code fixes that — it requires building pages. It is not fabricated here, and thin
"doorway" pages were deliberately not created (explicitly out of scope per the
brief's non-negotiable rules).

---

## 1. Initial problems found

| # | Problem | Severity |
|---|---------|----------|
| 1 | No structured data (Organization / WebSite / SoftwareApplication) — engines had no machine-readable entity | High |
| 2 | No `llms.txt` | Low |
| 3 | `robots.txt` was a bare `Allow: /` with no explicit AI-search crawler policy and no API exclusion | Low |
| 4 | No public marketing content of any kind (landing/pricing/product/blog) | **Strategic — High** |
| 5 | Single course only (ES→EN); no course/language selection | Medium (product) |
| 6 | Pre-render `<head>` was fixed pre-session; per-route titles now handled in JS (crawlers see the default until render) | Low |

Already in place before this pass (shipped earlier in the project): per-route
`<title>`/description via the router, canonical, Open Graph + Twitter cards, a
real 1200×630 OG image, `sitemap.xml` (9 URLs incl. /privacy, /terms), branded
in-app 404, mobile-responsive layout, WCAG-AA contrast + reduced-motion.

## 2. Changes implemented (this pass)

- **Structured data** in `index.html` — JSON-LD `@graph` with `Organization`
  (Brainfy AI Inc.), `WebSite`, and `SoftwareApplication`
  (`EducationalApplication`, feature list, factual description). **No price
  asserted** — there is no public pricing page to back it, and schema must
  reflect visible content.
- **`public/robots.txt`** — explicit allow for Googlebot, Bingbot, OAI-SearchBot,
  PerplexityBot, ClaudeBot, Claude-Web, Google-Extended, GPTBot; `Disallow:
  /api/` for everyone; sitemap reference retained.
- **`public/llms.txt`** — machine-readable product summary + public page list.
- Verified all of the above survive the production build (`dist/`).

## 3. Technical SEO status

| Item | Status |
|------|--------|
| Crawlability (public pages) | ✅ open |
| Indexability | ✅ (public pages; app shell is thin by nature) |
| robots.txt | ✅ explicit, valid |
| sitemap.xml | ✅ 9 canonical URLs |
| Canonical URLs | ✅ |
| Title / meta description | ✅ default + per-route in JS |
| Open Graph / Twitter | ✅ + real OG image |
| Structured data | ✅ Organization/WebSite/SoftwareApplication |
| Mobile | ✅ responsive |
| Accessibility | ✅ AA contrast, reduced-motion, focus visible |
| HTTPS / status codes | ✅ (Vercel); SPA rewrite serves index.html, real 404 screen in-app |
| Core Web Vitals | ⚠️ not field-measured; bundle ~140 KB gzip, no obvious regressions |
| JS rendering | ✅ `/`, `/privacy`, `/terms` prerendered at build (`scripts/prerender.mjs`); in-app routes remain client-rendered |

## 4. Google readiness
Googlebot allowed; sitemap + canonical + structured data in place. **Not yet
done (owner tasks):** verify the property in Search Console, submit the sitemap.
No GSC verification token is present in the repo — none was removed.

## 5. Bing readiness
Bingbot allowed; same sitemap/canonical. IndexNow **not** implemented (low value
until there's frequently-changing public content). Owner task: Bing Webmaster
Tools verification.

## 6. ChatGPT Search readiness
`OAI-SearchBot` explicitly allowed; no CDN/WAF/JS-challenge blocking (Vercel
static + SPA). Structured data + `llms.txt` give it a clean entity to read.
Ceiling is low until public content exists.

## 7. AI crawler access status
Allowed: Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot, Claude-Web,
GPTBot, Google-Extended. Blocked: none (only `/api/` is disallowed for all).
**Training stance preserved** — GPTBot/Google-Extended remain allowed, as before;
this was not changed. Flip either to `Disallow` if you want to opt out of AI
training while keeping search discovery.

## 8. Schema implementation
`Organization`, `WebSite`, `SoftwareApplication` (JSON-LD, validated). Candidates
once public pages exist: `Offer`/`AggregateOffer` (needs a public pricing page),
`FAQPage` (AI-citation value; not a Google rich-result driver for commercial
sites since 2023), `BreadcrumbList`, `Article`/`BlogPosting` (needs a blog),
`Course`/`LearningResource` (genuinely apt for the lessons if surfaced publicly).

## 9. Keyword → page map
**Blocked.** One primary intent should map to one page; there is one public
entry page and two legal pages, so there is nothing to map yet. Target intents to
capture once a marketing site exists: "learn English by talking to an AI",
"AI English speaking practice", "English pronunciation practice app",
"Spanish to English conversation practice".

## 10. Conversational query map
**Blocked (same reason).** Representative queries to build content around:
"What's the best way to practice speaking English with AI?",
"How can a Spanish speaker practice English conversation?",
"Is there an app where I can talk to an AI English tutor?"

## 11. Entity map
Implemented via JSON-LD: **Brainfy AI Inc.** (org) → publishes → **Brainfy
Languages AI** (SoftwareApplication, EducationalApplication) → tutors (Maya,
Kenji, Léo, Amara, Sofia) as product personas. Missing: verified `sameAs` social
profiles — none were added because none are verified (fabricating them is
forbidden). Add real LinkedIn/X/YouTube URLs to the Organization `sameAs` when
available.

## 12. Internal linking strategy
In-app nav is sound (sidebar, bottom nav, topbar). Public cross-linking is
minimal by nature: sign-in ↔ /privacy ↔ /terms are linked. Real internal-linking
work depends on having public content.

## 13. Content gaps
Everything top-of-funnel: landing page, pricing page, per-feature pages, "how it
works", use-cases, a blog / guides, comparison pages (vs Duolingo/Speak/Babbel),
and FAQs. This is the single biggest SEO/AEO/GEO opportunity and the biggest
current gap.

## 14. Local SEO
N/A — global digital product, no physical location.

## 15. SaaS SEO
Partially applicable, mostly blocked: the product is real, but SaaS SEO wants
problem/feature/use-case/comparison/alternatives pages that don't exist. Do not
build feature pages for capabilities that aren't shipped.

## 16. E-commerce SEO
N/A.

## 17. AEO opportunities
Once public pages exist: concise "What is Brainfy Languages AI?" definition
block, a real FAQ answering pricing/how-it-works/who-it's-for, and a features
page — each written answer-first. Structured data already primes the entity.

## 18. GEO / AI visibility opportunities
Entity clarity (done), `llms.txt` (done). Next: publish citable, first-hand
content — how the AI-tutor pedagogy works, the CEFR approach, real example
lessons — the kind of original material AI engines cite. Monitoring prompts to
track: the conversational queries in §10.

## 19. Remaining technical issues
- Client-only rendering: non-JS engines see only `<head>`. If organic search
  becomes a priority, pre-render or SSR the public pages (a static marketing site
  or Next.js for the public surface is the clean fix).
- Core Web Vitals not field-verified (no GSC/CrUX yet).
- No GSC/Bing verification yet (owner task).

## 20. 30-day plan
1. Owner: verify Google Search Console + Bing Webmaster Tools; submit sitemap.
2. Build a **public landing page** (value prop, how-it-works, CTA to sign up) —
   pre-rendered/static so it's crawlable. This unblocks most of §§9–18.
3. Add a **public pricing page** with the real live prices → then add `Offer`
   schema that matches it.
4. Add real `sameAs` social profiles to the Organization schema.

## 21. 60-day plan
1. Feature pages + a "how the AI tutor works" explainer (first-hand, citable).
2. FAQ page (answer-first) with `FAQPage` schema for AI-citation value.
3. 3–5 genuinely useful guides ("how to practice English speaking", CEFR
   explained, pronunciation tips) — depth over volume, no filler.
4. Pre-render/SSR the public surface if organic is a priority.

## 22. 90-day plan
1. Comparison pages (honest, sourced) vs the named competitors.
2. Internal-linking pass across the new public content.
3. IndexNow once public URLs change often enough to warrant it.
4. Measure: organic impressions/clicks in GSC, AI-referral traffic in analytics
   (note: AI referrers are often not reliably attributable), and track the §10
   monitoring prompts by hand.

---

### Non-negotiables honored
No keyword stuffing, no doorway/thin pages, no fabricated reviews, ratings,
prices, authors, customers, partners, awards, or schema. No training-permission
changes. No security/privacy weakening (only `/api/` disallowed; RLS untouched).
