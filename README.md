# Dubai Beauty Center

Premium multi-page web application for Dubai Beauty Center (Ewelina Rybarczyk) ,
aesthetic medicine in Owińska near Poznań, Wągrowiec and Miami, plus Dubai Academy training.

Built from live research on @dubai_beauty_center (pinned posts incl. the 11-slide
"About Me" carousel) and the Booksy link in bio (services and pricing).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- lucide-react icons
- Fraunces variable family throughout: display cut (opsz large, SOFT 40, WONK 1, weight 600) for headings, text cut (opsz small, SOFT 100, WONK 0, weight 420) for body

## Pages

- `/` home, champion-led hero, concerns bento, featured treatments, results, owner, training, FAQ
- `/zabiegi` treatments, search, category filters, Lumora-style service cards, full price list, visit planner
- `/zabiegi/[slug]` 12 individual treatment pages
- `/efekty` before/after gallery from the clinic's real work
- `/o-nas` Ewelina Rybarczyk biography and awards
- `/szkolenia` Dubai Academy training funnel
- `/cennik` full Booksy price list (90+ services), searchable
- `/kontakt` locations, hours, ratings, map

## Conversion features

- Booksy booking CTAs throughout, sticky mobile booking bar
- "Plan wizyty" (visit planner): add treatments, see estimated total, then book
- Real Booksy prices, ratings (4.9 Owińska / 5.0 Wągrowiec) and phone number
- SEO metadata, Open Graph, schema.org HealthAndBeautyBusiness, sitemap, robots

## Brand

Espresso brown, deep burgundy (from her clinic scrubs), champagne gold and ivory.
Crescent-moon mark from the Instagram bio. Service cards follow the supplied
reference: glass pill tags, star rating, image dissolving into a dark panel,
serif headline and a white pill CTA. Layouts follow the supplied DermaCare
bento inspiration.

Images are the clinic's own published photos (Booksy/Instagram), served from
the Booksy CDN so the repository stays text-only.

## Develop

```bash
npm install
npm run dev
npm run build
```

## To confirm with the owner before launch

- Exact Miami business name/address, regular weekly opening hours
- Current Dubai Academy dates, prices and co-financing terms
- Written consent for every before/after photo and medical-advertising compliance
- High-resolution originals for hero/interior/training photography
