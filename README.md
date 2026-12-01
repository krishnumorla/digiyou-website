# DigiYou website (Node.js)

This is the DigiYou Digital Agency website, built with Node.js, Express and EJS templates.

## Run it

```bash
npm install
npm start          # http://localhost:3000
npm run dev        # auto-restarts when you change a file
```

You need Node 18 or newer. To use a different port, set `PORT`, for example `PORT=8080 npm start`.

## Pages
`/` home · `/about` · `/services` · `/approach` · `/work` · `/contact` · plus a 404 page

## Design
- **Type:** Helvetica Neue Light with tight letter-spacing. Windows and Android don't have Helvetica Neue, so they use Inter Tight instead.
- **Motion:** smooth scrolling with Lenis (served from `node_modules`); an intro animation on the first visit; headings that slide up line by line; text that brightens word by word as you scroll; parallax on images and the photo grid; numbers that count up. All of it switches off for visitors who have reduced motion turned on.
- **Layout:** black and off-white sections, a pill-shaped nav that turns dark-on-light over the light sections, and the logo traced to SVG in `public/img/`.
- **Images** in `public/img/` were taken from digiyou.in. Swap in your own at the same file names, or change the paths in `data/site.js`.

## Editing content
Almost all the text is in **`data/site.js`**: services, values, stats, FAQs, process steps, offices, social links and projects. Change it there and every page updates.

- **Projects** (`work` in `data/site.js`) are **sample tiles** with made-up titles. Replace them with your real case studies.
- The colours are CSS variables at the top of `public/css/style.css` (`--spark`, `--violet`, and so on).

## Contact form
Each enquiry is validated and added to `data/enquiries.json`. To get an email for each one, add nodemailer (or a CRM or WhatsApp API call) where the `TODO` is in `server.js`.

## Deploy
The site runs on any Node host: Render, Railway, a VPS with PM2, Hostinger Node hosting, and so on.
```bash
npm install --omit=dev
NODE_ENV=production PORT=3000 node server.js
```
