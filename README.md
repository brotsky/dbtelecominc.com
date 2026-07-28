# DB Telecom Inc. — Website

Static marketing site for **DB Telecom Inc.**, a California-licensed smart home,
lighting, networking, security, and commercial access control integrator
(CSLB #1119513).

Live copy of <https://db-telecom-inc.brotsky.chatgpt.site/>, deployed as a
zero-build static site on Vercel.

## Structure

```
index.html                 Fully pre-rendered landing page
favicon.svg
assets/
  index-D6cPQRkF.css        Site styles
  _vinext_fonts/            Geist + Geist Mono web fonts (woff2)
logos/                       Brand partner logos (SVG)
vercel.json                 Static hosting config + long-cache headers for /assets
```

There is no build step — the HTML is pre-rendered and served directly.

## Contact form

The consultation form (`#consultation`) posts to
[Web3Forms](https://web3forms.com/). Submissions are delivered by email via the
`access_key` in `index.html`. The form works without JavaScript (native POST);
a small progressive-enhancement script submits via `fetch` and shows an inline
status message so visitors stay on the page. A `botcheck` honeypot field guards
against spam.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

Hosted on Vercel and connected to this GitHub repository — every push to the
default branch triggers a production deployment.
