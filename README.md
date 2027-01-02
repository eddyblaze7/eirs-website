# Website of Edd Innovation Solutions and EIRS

Built with [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com) and TypeScript. [Astro](https://astro.build) turns the pages into ready HTML, so they open fast on slow connections. No cookies.

- Change the prices, way to pay, phone, address, version and download link: `src/data/site.mjs`
- Change the words of a page: `src/views/`
- Change the download prompt: `src/components/DownloadDialog.tsx`
- Change the demo on the first page: `src/components/Demo.tsx`
- Change the colours: the top of `src/styles/global.css`
- New agreement or manual: replace `src/data/agreement.txt` or `public/EIRS-manual.pdf`

Needs Node 22.23.4 or later.

    npm install
    npm run dev      (shows the site at http://localhost:4321 while you work)
    npm run build    (makes the finished site in dist)
    npm run check    (looks for mistakes in the code)

Cloudflare builds the site after each push to main: build command `npm run build`, output folder `dist`.

While something in `site.mjs` is null, the site shows "To be added" and asks search engines not to list it.
Never put the app's code, the seller tool or a license key in this folder.
