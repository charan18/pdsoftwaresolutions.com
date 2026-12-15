# PD Software Solutions website

This is the marketing website for **PD Software Solutions**, an independent software studio that builds SaaS products, chatbots, AI agents, websites and apps for individuals and businesses.

The site is plain HTML, CSS and a little JavaScript. There is no framework, no build step and no tracking. It opens straight from the repository and is made for GitHub Pages at **https://pdsoftwaresolutions.com**.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home: opening statement, the five services, how the work goes, plain facts, call to action. |
| `services.html` | One section per service (SaaS, chatbots, AI agents, websites, apps) and how we price. |
| `about.html` | About the studio, how we work, and who we work well with. |
| `contact.html` | Email address, what to include in a message, and what happens next. |
| `css/style.css` | All styles. Colours, fonts and spacing are set in one place at the top. |
| `js/main.js` | Small extras: footer year, header shadow, quiet reveal on scroll, copy-email button. The site works without it. |
| `assets/favicon.svg` | The PD monogram, used as the browser tab icon. |
| `assets/og-image.svg` | Source for the sharing image. |
| `assets/og-image.png` | Sharing image (1200 × 630) used by the Open Graph and Twitter tags. |
| `CNAME` | Custom domain for GitHub Pages: `pdsoftwaresolutions.com`. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, without Jekyll. |
| `README.md` | This file. |

## Changing the text

Open the HTML file you want to edit. Each page has the same parts:

- **Head**: the `<title>`, `<meta name="description">`, canonical link and the Open Graph / Twitter tags. Update the description on the page you changed.
- **Header and footer**: copied into all four pages. If you change a navigation link or the footer, change it in every HTML file. The link for the current page has `aria-current="page"`.
- **Main content**: written directly in the HTML. Headings use `h1` once per page, then `h2` and `h3`.

A few house rules keep the pages consistent and accessible:

- Keep one `h1` per page.
- Give every `<section>` an `aria-labelledby` that points to its heading.
- Keep link text meaningful ("See what we build", not "click here").
- Use plain, specific words. No hype, no invented prices, no fake client names.
- If you add an image, write real alt text. Decorative graphics get `alt=""` or `aria-hidden="true"`.

## Changing colours and fonts

Everything is in the `:root` block at the top of `css/style.css`:

```css
--paper: #f4efe4;       /* page background (warm off-white) */
--paper-deep: #ebe4d3;  /* tinted sections and example boxes */
--ink: #1a1814;         /* headings and body text */
--ink-soft: #4c463c;    /* secondary text */
--rule: #d3c9b5;        /* thin lines */
--accent: #b23f17;      /* the one strong colour: links, numbers, buttons */
--accent-deep: #8c2f0f; /* accent on hover and for link text on paper */
--accent-light: #f0a27e;/* accent on dark backgrounds */
```

- **Change the accent or the ink colour** in `:root` and the whole site follows.
- The monogram and the sharing image use the accent colour directly. If you change it, also update the fill colours in `assets/favicon.svg`, `assets/og-image.svg` and the inline `<svg class="brand__mark">` in the four HTML files. Re-export `assets/og-image.png` at 1200 × 630 after changing the SVG.
- **Fonts**: headings use Fraunces and body text uses Public Sans, loaded from Google Fonts in each page's `<head>`. To use other fonts, change the Google Fonts link in all four pages and the `--font-display` / `--font-body` variables. The fallback stack (Georgia for headings, system sans for body) keeps the site usable if Google Fonts is blocked.
- **Spacing and size**: `--wrap` sets the maximum content width, `--gutter` the side padding, and `--section` the space above and below each section.

## Adding or renaming a service

1. Add or edit the row in the service list on `index.html`.
2. Add or edit the `<article class="service" id="...">` block on `services.html`, and its jump link in the "Services on this page" list.
3. Update the Services list in the footer of all four pages.

## Testing locally

There is nothing to install or build. From the project folder run:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. You can also double-click `index.html`; the pages work from the file system too. The copy button on the contact page needs a secure context (`https` or `localhost`), so it stays hidden when opened as a local file.

## Deploying to GitHub Pages

The site is made for the repository **`charan18/pdsoftwaresolutions.com`**.

Already in the repository:

- `CNAME` contains `pdsoftwaresolutions.com`.
- `.nojekyll` is present, so GitHub Pages serves the files without running Jekyll.

Steps:

1. Push the site to the `main` branch of `charan18/pdsoftwaresolutions.com`.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**, and save.
3. Under **Custom domain**, enter `pdsoftwaresolutions.com` and save. GitHub reads the `CNAME` file, so this should already be filled in. Tick **Enforce HTTPS** once the certificate is ready.
4. At the domain registrar, point the domain to GitHub Pages:
   - Apex domain `pdsoftwaresolutions.com`: four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - `www`: a `CNAME` record to `charan18.github.io`.

After the first deploy, the site is live at https://pdsoftwaresolutions.com. For later changes, edit the files, commit, and push to `main`; GitHub Pages updates within a minute or two.

To update the site from a new commit on another branch, merge or fast-forward that branch into `main` first, then push `main`.
