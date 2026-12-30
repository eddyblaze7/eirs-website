# Website of Edd Innovation Solutions and EIRS

Built with [Astro](https://astro.build). The finished site is plain HTML and CSS: no cookies, no scripts.

- Change the price, way to pay, phone, address and download link: `src/data/site.mjs`
- Change a page: `src/pages/`
- Change colours and sizes: `src/styles/site.css`
- New agreement or manual: replace `src/data/agreement.txt` or `public/EIRS-manual.pdf`

Needs Node 22.23.4 or later.

    npm install
    npm run dev      (shows the site at http://localhost:4321 while you work)
    npm run build    (makes the finished site in dist)

Cloudflare settings: build command `npm run build`, output folder `dist`.

While something in `site.mjs` is still null, the site shows "To be added" and asks search engines not to list it.
Never put the app's code, the seller tool or a license key in this folder.
