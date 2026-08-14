# Lucky Aiguokun — Marketing Portfolio

A premium, conversion-focused portfolio positioning Lucky as a customer-centric digital
marketing and growth strategist. Pure static HTML/CSS/JS — no build step, fast, SEO-friendly,
free to host on Render.

## Structure

| File | Page |
|---|---|
| `index.html` | Home — hero, differentiator, metrics, flagship case studies, method, VPD, insights, contact |
| `about.html` | Career story: Build → Design → Execute → Teach |
| `work.html` | Case-study index |
| `tinkasave.html` | Case study 01 — TinkaSave (Build) |
| `setlwork.html` | Case study 02 — Setlwork (Design & Grow) |
| `twistfizz.html` | Case study 03 — TwistFizz C.I.C. (Execute & Optimise) |
| `capabilities.html` | Capabilities organised by outcome + tools |
| `value-proposition-design.html` | VPD Lab — signature specialism |
| `insights.html` | Thought-leadership article cards |
| `contact.html` | Contact — email, LinkedIn, CV |
| `css/style.css` | The whole design system ("strategist's working paper": paper surfaces, ink shell, burnt-orange accent) |
| `js/main.js` | Mobile nav, scroll reveal, number counters, case-study sub-nav |

Plus: `render.yaml`, `sitemap.xml`, `robots.txt`, `404.html`, `assets/img/` (favicon + OG image).

## Deploy on Render (free)

1. Push this folder to a GitHub repo (public or private).
2. In the [Render dashboard](https://dashboard.render.com): **New → Static Site**, connect the repo.
3. Settings: Build Command — *leave empty*; Publish Directory — `.`
   (Or click **New → Blueprint** and Render will read `render.yaml` automatically.)
4. Deploy. You'll get a URL like `https://lucky-aiguokun-portfolio.onrender.com`.
5. Optional: add a custom domain in Render → Settings → Custom Domains.

**After deploying:** find-and-replace `https://luckyaiguokun.onrender.com` in all `.html` files,
`sitemap.xml` and `robots.txt` with your real URL (canonical tags, OG tags and sitemap all use it).

## How to add media (no code editing)

Drop images into `assets/media/` using the exact filenames listed in
`assets/media/MEDIA-GUIDE.txt` (e.g. `twistfizz-seo.png`, `profile-photo.jpg`).
Each image automatically appears in its section and hides the matching
"Evidence required" placeholder. On GitHub: repo → `assets/media` →
**Add file → Upload files** → commit. Render redeploys automatically.

## How to update content

- **Add a case study:** copy any case-study page, edit the sections, add a card in `work.html`
  and `index.html`, and a line in `sitemap.xml`.
- **Publish an insight:** in `insights.html`, replace a draft card's "coming soon" line with a
  link to your article page (copy a case-study page as an article template).
- **Metrics:** update numbers in `index.html` (`data-count` drives the counter animation).
- **Placeholders:** search the project for `[INSERT` and `[ADD` to find everything awaiting
  your input.

## Information needed from Lucky (to replace placeholders)

1. **LinkedIn URL** — replace `href="#"` links marked `data-todo="linkedin"` (footer + contact page).
2. **CV PDF** — drop it at `assets/cv/Lucky-Aiguokun-CV.pdf`.
3. **Professional photograph** — recommended for About page.
4. **MSc Digital Marketing** — institution and year (about.html).
5. **TwistFizz evidence** (redact anything sensitive):
   - GA4 organic traffic + overview screenshots
   - Search Console local-keyword screenshot
   - Redacted Google Ads & Meta Ads Manager screenshots + one ad creative each
   - Best-performing social post screenshots; a newsletter example + MailerLite report
   - Looker Studio dashboard (recreated/redacted) and campaign results: bookings, occupancy %, pass sales
6. **Setlwork** — landing-page screenshot, a resource/toolkit example, any verified funnel metrics.
7. **TinkaSave** — app screenshots / launch-era brand assets.
8. **LinkedIn recommendations or testimonials** (never invented — add only real ones).
9. **Final domain** for canonical URLs, sitemap and OG tags.
