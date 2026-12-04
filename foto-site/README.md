# Friends of the Old website

A static multi-page FOTO website using the supplied Bootstrap 4 template assets and interaction scripts, with FOTO content and a sky blue, black and white palette.

## Run locally

From this directory run `python3 -m http.server 8001`, then visit `http://localhost:8001/`. The home page is `index.html`.

## Structure

- `index.html`, `who-we-are.html`, `what-we-do.html`, `contact.html`, `donate.html` are the five primary pages.
- `privacy.html` and `legal.html` are starter pages requiring confirmation.
- `assets/css/` contains the template styles and the small FOTO component stylesheet.
- `assets/js/` retains the template scripts for navigation, slider, accordions, gallery, animation and scroll behavior. `foto.js` adds contact form feedback. The loading screen has been removed.
- `images/` contains the supplied FOTO photographs. Pages use those photographs with descriptive alt text. The original source image directory is retained so you can see and replace each image in place.

## Theme colour

The active stylesheet is `assets/css/color-themes/sky-blue-theme.css`; it uses sky blue accents with black and white. To change themes, update the `theme-color-file` stylesheet link in each HTML page. The original `purple-theme.css` is retained as an alternate template palette.

## Contact form

The contact form has browser-side required field and email validation but does not send submissions yet. To enable submissions, choose a service and update the form endpoint, field names, and related privacy terms. The current client-side message tells visitors that email is the working contact route.

## Before publishing

Resolve each item in `TODO-CONFIRM.md`, review image use and captions in `PHOTO-REQUESTS.md`, and confirm the privacy and legal notice wording. Social profile URLs and donation routes are deliberately left unconfigured.
