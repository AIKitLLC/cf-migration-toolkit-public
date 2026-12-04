# CHECK-SEO-PARITY — keep search signals when you change host or platform

A companion to [CHECK-CUTOVER](CHECK-CUTOVER.md). This list focuses on URLs, metadata, sitemaps, and Search Console.

Nobody can guarantee rankings after a move. Traffic usually drops when redirects are missing, metadata is dropped, or a `robots` / `noindex` rule is left in place at launch — not because you changed CDN.

AI Kit LLC is not affiliated with or endorsed by Cloudflare or Google.

## Before you switch — `SEO-BEFORE`

| ID | What to do |
|---|---|
| `SEO-URL-DUMP` | Export every indexable URL, including archives, tags, pagination, and PDFs or images that already appear in Google. |
| `SEO-GSC-EXPORT` | Download 12–16 months of Search Console performance (pages and queries) as a baseline. |
| `SEO-REDIRECT-MAP` | Every URL whose path changes gets exactly one 301 to the closest replacement. No chains. Use 302/307 only when the change is truly temporary. |
| `SEO-META-COPY` | Titles, descriptions, canonicals, Open Graph tags, and structured data travel with each URL. |
| `SEO-ROBOTS` | Save the current `robots.txt` and any `noindex` / `x-robots-tag` rules. Staging should be `noindex`; production should not. |
| `SEO-SITEMAP-OLD` | Keep a copy of the old sitemap for later comparison. |

## After you switch — `SEO-AFTER`

| ID | What to do |
|---|---|
| `SEO-RECRAWL` | Recrawl the old list: 200 or a single 301, no mass 404s, no chains. |
| `SEO-CANONICAL` | Each production page canonicalizes to its own final URL on the chosen host (www or apex). |
| `SEO-SITEMAP-NEW` | The new sitemap lists live URLs only. Resubmit it in Search Console. |
| `SEO-ROBOTS-LIVE` | `robots.txt` points at the new sitemap and no longer blocks crawlers or carries a staging `noindex`. |
| `SEO-WATCH` | Watch coverage, 404s, and top pages for two to four weeks. Keep the old host until the numbers look stable. |

## Check one URL by hand — `SEO-ONE-URL`

```bash
curl -sSI https://example.com/your-page/ | grep -Ei '^HTTP|^location:|^x-robots-tag:|^cf-ray:'
curl -sS https://example.com/your-page/ | tr '>' '\n' | grep -Ei 'rel=.canonical|meta name=.robots|og:url'
```

On Cloudflare Pages, a deleted asset can be retained in a data center for up to about a week. A 301 in `_redirects` for a removed path usually takes effect sooner than waiting for that cache to expire. See Cloudflare’s documentation on [Pages asset retention](https://developers.cloudflare.com/pages/configuration/serving-pages/).
