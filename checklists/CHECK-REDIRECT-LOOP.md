# CHECK-REDIRECT-LOOP — when a site returns ERR_TOO_MANY_REDIRECTS after you enable Cloudflare

**Symptom:** the browser reports “too many redirects” or “the page isn’t redirecting properly,” and `curl -sSI` shows a 301/302 chain that does not stop.

AI Kit LLC is not affiliated with or endorsed by Cloudflare. These are self-checks, not a diagnosis for every origin.

## Three common causes

### `LOOP-FLEXIBLE`

SSL/TLS is set to **Flexible** while the origin (or WordPress, a plugin, or `.htaccess`) already redirects HTTP to HTTPS. Cloudflare talks to the origin over HTTP, the origin sends the client back to HTTPS, and the loop starts.

**What to do:** set SSL/TLS to **Full (strict)** if the origin already has a valid certificate. If the origin has *no* certificate, install one on the origin first (Let’s Encrypt or a Cloudflare Origin CA certificate), then enable Full (strict). Do not change WordPress to `http://` and leave Flexible — the site may appear to load, but traffic between Cloudflare and the origin would be unencrypted.

Cloudflare documentation: [Troubleshooting redirect loop errors](https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/).

### `LOOP-HOST`

The hostname is inconsistent: WordPress `Site URL` / `Home` is `https://www.example.com` while a Cloudflare Redirect Rule or Page Rule sends traffic to the apex (or the other way around).

**What to do:** pick one canonical hostname. WordPress, Cloudflare rules, and the certificate should all agree. Check:

```bash
curl -sSI https://example.com/ | grep -Ei '^HTTP|^location:'
curl -sSI https://www.example.com/ | grep -Ei '^HTTP|^location:'
```

There should be a single 301 to the final URL, then 200.

### `LOOP-PLUGIN`

An SSL, cache, or “force HTTPS” plugin on WordPress (or a host rule) fights Cloudflare’s Always Use HTTPS setting.

**What to do:** let Cloudflare handle HTTP-to-HTTPS at the edge; turn off a duplicate “force SSL” layer in the plugin if you do not need it. Purge the plugin cache and the Cloudflare cache after you change settings.

## Check order — `LOOP-ORDER`

1. Write down the current SSL/TLS mode (Flexible, Full, or Full (strict)).
2. Temporarily pause Cloudflare (Overview) or set the record to DNS only (grey cloud) to see whether the origin is clean on its own.
3. If the origin already serves HTTPS correctly: unpause, set Full (strict), turn on Always Use HTTPS, and remove a www/apex rule that points the opposite way.
4. Check WordPress Settings → General, or `siteurl` / `home` in the database, and match them to the final URL.
5. Clear the browser cache or use a private window, because a cached HSTS policy can hide the result.

## Command — `LOOP-CURL`

```bash
# Follow at most 15 redirects
curl -sSI -L --max-redirs 15 https://example.com/ | grep -Ei '^HTTP|^location:|^server:|^cf-ray:'
```

If you still do not have a 200 after 15 hops, that is a loop, not “DNS still propagating.”
