# Free Cloudflare cutover checklists

Step-by-step checks you can run yourself with a browser and `curl`. They describe risks and test commands. They do not promise uptime, rankings, or speed, and they do not sell a service.

AI Kit LLC is not affiliated with or endorsed by Cloudflare, WordPress, Astro, or Google.

- [CHECK-CUTOVER](CHECK-CUTOVER.md) — before and after you point DNS at Cloudflare
- [CHECK-REDIRECT-LOOP](CHECK-REDIRECT-LOOP.md) — fixing ERR_TOO_MANY_REDIRECTS
- [CHECK-SEO-PARITY](CHECK-SEO-PARITY.md) — keeping search signals when you change host

These checklists complement `cfmt verify` in this repository, which can compare an old origin with a new one in bulk.
