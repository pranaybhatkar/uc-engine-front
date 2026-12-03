# UC Repeat-Booking Discovery Engine

This is the public page for an independent graduation project. The live page is `public/index.html`, served at `/` by a rewrite in `next.config.ts`. The earlier Next.js page is kept in `app/page.tsx` and `backups/app-page.old.tsx` as a rollback; it is not served at `/`.

## Change a link

Open `data/links.json` and change the text inside the quotes for the link you want to update.

`predev` and `prebuild` copy that file to `public/links.json`, which the page reads. If you change a form URL, also update the two hardcoded fallback links in `public/index.html` so the fallback points to the same form. The fallback is used only if `links.json` cannot load or contains a `PASTE_...` placeholder.

## Change a number or label

Open `public/index.html` and edit the text there. The stage counts and shortlist data are in the `STAGES` and `OPP` arrays near the bottom of the file. The page calculates its percentages in the browser, so check the result locally:

```powershell
npm run dev
```

Then open http://localhost:3000.

`data/stats.json` belongs to the earlier Next.js page. The live page does not read it.

## Publish the change

The page reads `data/links.json` when Vercel builds it, so you must publish after editing it.

Usual way — commit the change first, then push:

```powershell
git add data/links.json public/index.html
git commit -m "Update site facts"
git push
```

Alternative — publish directly with Vercel:

```powershell
vercel --prod
```

Then open https://uc-engine-front.vercel.app and check the page.

## Secrets

Do not put tokens, keys, passwords or `.env` files in this project. This page does not need them.
