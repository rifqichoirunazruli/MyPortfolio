# Rifqi Nazruli, video portfolio

Built with [Astro](https://astro.build).

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # output in dist/
```

## Editing content

- `src/data/situs.js`: name, bio, contact details.
- `src/data/karya.js`: clients and videos, in page order.

Full videos play from Google Drive, so the folder must stay shared as "Anyone with the link".

## Display font

Headings use Neue Machina Ultrabold. It is a licensed font and is not included. Put the file in `public/font/` (for example `NeueMachina-Ultrabold.woff2`) and rebuild. Without it, headings use Space Grotesk. If this repo is public, check that the licence allows hosting the file.

## Autoplaying clips

The hero and tiles play short silent clips from `public/klip`. Without a clip they show an image from `public/poster` or a colour block.

- On GitHub: Actions tab, "Make video clips", Run workflow.
- Locally (needs ffmpeg): `npm run media`
- From a downloaded copy of the Drive folder: `npm run media -- ~/Downloads/Video`

Clips start at 35% of each video. To pick a better moment, replace the matching `.mp4` in `public/klip`, keeping its name.

## Deploy

Import this repo in Vercel or Netlify. Both detect Astro automatically.
