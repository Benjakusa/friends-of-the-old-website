# Friends of the Old Kenya website

Static multi-page website for Friends of the Old (FOTO), a community-based organisation working in Lower Nyakach, Kenya.

## Deploy with Vercel

1. Import this GitHub repository into Vercel.
2. Set the project root to the repository root.
3. No build command is needed. The included `vercel.json` publishes the static files from `foto-site/` and provides clean, trailing-slash URLs.
4. Add `friendsoftheoldkenya.org` to the Vercel project after its DNS is configured.

The site includes page-specific titles and descriptions, canonical URLs, social sharing metadata, organisation structured data, `robots.txt` and `sitemap.xml`.

## Local preview

From `foto-site/`, run `python3 -m http.server 8001` and open `http://localhost:8001/`.
