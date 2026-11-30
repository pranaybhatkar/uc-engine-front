# UC Repeat-Booking Discovery Engine

This is the public page for an independent graduation project. It shows facts from two data files. Do not edit `app/page.tsx` to change facts.

## Change a link

Open `data/links.json` and change the text inside the quotes for the link you want to update.

If a link is not ready yet, leave it as `PASTE_...`. The button will show “Link coming soon”. Leave `deck` empty if there is no deck.

## Change a number or label

Open `data/stats.json` and change the value you want. Percentages are already written there; the page never calculates them.

If you changed a stage `count`, refresh the bar widths. From this project folder, run:

```powershell
node scripts/update-bar-percent.mjs
```

This updates `barPercent` in `data/stats.json`. Do not edit `barPercent` by hand.

## Publish the change

The page reads the data files when Vercel builds it, so you must publish after editing them.

Usual way — commit the change first, then push:

```powershell
git add data/links.json data/stats.json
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
