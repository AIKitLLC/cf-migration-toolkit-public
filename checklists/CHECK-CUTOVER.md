# CHECK-CUTOVER — before and after you point DNS at Cloudflare

A webmaster can run these checks with a browser, `curl`, and (if they have one) their own Cloudflare account. The steps describe risks; they do not promise uptime, rankings, or speed.

AI Kit LLC is not affiliated with or endorsed by Cloudflare, WordPress, or Astro.

The `cfmt` verifier in this repository can compare many URLs, a sitemap, and redirects in one pass (`pnpm cfmt verify`).

## Before you change DNS — `PRE-SWITCH`

1. `PRE-CRAWL`: Export every indexable URL (pages, archives, feeds, and public media). Save the list.
2. `PRE-BASELINE`: Download Search Console data (top pages and queries) so you have a baseline.
3. `PRE-MAP`: Build a redirect map from each old URL to its new URL. Every changed path needs a single 301, not a chain, and not a long-lived 302.
4. `PRE-META`: Copy titles, meta descriptions, canonical tags, Open Graph tags, and structured data for every important page.
5. `PRE-ORIGIN-HTTPS`: Confirm the origin already serves valid HTTPS *before* you turn on the orange-cloud proxy. If the origin has no certificate, do not set SSL/TLS to Flexible “just to get it working.”
6. `PRE-DNS-LIST`: Copy every current DNS record (A, AAAA, CNAME, MX, TXT, SRV, NS). Recheck MX and mail TXT records after the zone is on Cloudflare.
7. `PRE-APEX-WWW`: Pick one canonical hostname (www or apex) and write down the redirect direction.
8. `PRE-FORMS`: Send a test submission on contact forms and run a test query on site search, on staging.
9. `PRE-NOINDEX`: Staging must be `noindex`. Note that this must be removed at launch.
10. `PRE-ROLLBACK`: Keep the old host and the old DNS records ready so you can roll back within 24–72 hours if needed.

## After cutover — `POST-SWITCH`

11. `POST-SSL`: Set SSL/TLS to Full (strict) when the origin has a valid certificate. Turn on Always Use HTTPS.
12. `POST-NOINDEX-OFF`: Remove any staging `noindex`, check `robots.txt`, and confirm canonicals point at the production domain.
13. `POST-RECRAWL`: Recrawl the old URL list. Each URL should return 200 or a single 301 — not a 404, a redirect chain, or ERR_TOO_MANY_REDIRECTS.
14. `POST-HEADERS`: On a few sample URLs, run `curl -sSI` and record `cf-ray`, `server`, the status code, and `location` if present.
15. `POST-SITEMAP`: The new sitemap should list live URLs only. Resubmit it in Search Console and watch coverage for two to four weeks.
16. `POST-MAIL`: Send a test message if the zone also holds mail DNS (MX, SPF, DKIM, DMARC).
17. `POST-HOLD`: Do not shut down the old host until traffic and indexing look stable.

## Quick checks — `CURL-SPOT`

```bash
# Status and redirects (replace example.com)
curl -sSI https://example.com/ | grep -Ei '^HTTP|^location:|^server:|^cf-ray:|^strict-transport|^x-robots-tag:'

# The same path over HTTP (you should see a single hop to HTTPS)
curl -sSI http://example.com/ | grep -Ei '^HTTP|^location:'
```

See also [CHECK-REDIRECT-LOOP](CHECK-REDIRECT-LOOP.md) and [CHECK-SEO-PARITY](CHECK-SEO-PARITY.md).
