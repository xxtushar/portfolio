# Tushar Singh — Portfolio 

A static site: plain HTML, CSS and JavaScript. No build step and no framework. It was exported from the Claude Design canvas "Tushar Singh — Portfolio v2" on 28 Dec 2026, and matches that design as of that date.

## Run it locally

Open a terminal in this folder and run:

```sh
npm start
```

That starts a small built-in server (`scripts/serve.mjs`, no dependencies to install) at http://localhost:3000. Set `PORT` to use another port, for example `PORT=8000 npm start`. Any other static server works too:

```sh
python3 -m http.server 8000
# or
npx serve .
```

Opening `index.html` straight from Finder mostly works, but some browsers block scripts on `file://`, so use a server.

## Deploy

Any static host works with this folder as it is:

- **Vercel / Netlify:** import the folder or repo. There's no build command, and the output directory is `.` (the root).
- **GitHub Pages:** push the folder and turn on Pages for the branch root.
- **Live site:** https://tusharsingh.runs-on.dev, hosted on Vercel. Every push to `main` deploys there automatically.

## What's where

| Path | What it is |
| --- | --- |
| `index.html` | Home: the opening animation on the first visit, then hero, Experience, Skills and Education |
| `work.html` | Things I've built: six project cards, each with a status, a one-line flow, stack, what I owned, proof and links |
| `contact.html` | Say hi: email, links and the note form |
| `assets/js/pages/*.js` | Each page's behaviour: the opening sequence, the grass background, the avatar, the name effect, copy buttons and motion |
| `assets/js/dc-lite.js` | A tiny runtime that runs the page logic written for the design canvas on a plain site |
| `assets/js/aetherglint.js` | The animated grass background (Originkit Aetherglint, built for this site) |
| `assets/js/originkit-mesh-text.js` | The hover effect on "Tushar Singh." on Home (Originkit Mesh Text, ported to plain JavaScript; this file is its source) |
| `assets/js/originkit-avatar.js` | The live avatar whose eyes follow the cursor (`@originkit/avatars`, see `source/avatar/`) |
| `assets/js/motion.js` | The Motion animation library |
| `assets/img/` | Still image of the grass (shown if WebGL isn't available), the avatar's still image, and a texture |
| `assets/downloads/` | `you-asked-we-shipped.zip`, the n8n workflows offered on the Work page |
| `assets/docs/` | Local copies of the three certificates. Not in git, and the site doesn't link to them (see Notes) |
| `scripts/serve.mjs` | The local server behind `npm start` |
| `design-source/` | The original Claude Design files, for reference only. They need the Claude Design editor to run |
| `source/aetherglint/` | The source the grass script was compiled from |
| `source/avatar/` | How the avatar script was bundled |

## The opening animation

- It shows once per browser and stays until the visitor slides the orange knob under the name ("slide to enter"). A tap on the knob, Enter or the right arrow key also enters. A short drag springs back. Clear the `localStorage` key `ts-intro` to see it again.
- The live grass sits behind a frosted layer, and a soft clear circle follows the cursor (or a finger, while touching).
- The name is a poster-style block: "TUSHAR" and "SINGH" in Archivo Black, each line fitted to the same width, with SINGH's letters growing from S to H. A cream starburst and an asterisk sit behind it, and the PORTFOLIO line sits underneath.
- The name reacts to the pointer: the block tilts toward it, SINGH's letters lift under it, and a press flicks the star into a spin.
- With reduced motion turned on, all of this stays still, and the slide control still works.

## Links on the site

- **Certificates** (Experience on Home) open Google Drive files. Each file must be shared as "Anyone with the link can view", or visitors see a "Request access" page.
- **GitHub:** You Asked, We Shipped links to `github.com/xxtushar/you-asked-we-shipped` and ResumeIQ to `github.com/xxtushar/resumeiq`. Pourfect, Car damage detection and hey-tushar link to the GitHub profile until their repos are public.

## Editing

- **Text and layout:** edit the HTML files directly. Styles sit in each page's `<style>` block in `<head>`, and the most recent design system rules are near the end of that block.
- **Behaviour:** edit `assets/js/pages/<page>.js`. Each file holds the page's logic class (a `Component` with `componentDidMount`, `renderVals` and so on). In the HTML, `data-on-click="name"` calls `renderVals().name`, and `data-h="name"` shows `renderVals().name` as text.
- **Grass colours:** search for `grassColor` in `assets/js/pages/*.js`.

## Notes

- **Fonts load from Google Fonts.** The main ones are Montserrat (headings), Instrument Sans (body), JetBrains Mono (labels), Archivo (the opening's name) and Anton (the opening's counter). A few others are requested by the page's font links as well.
- **The note form on Contact** uses a `mailto:` action, so it opens the visitor's email app. Swap in a form service (Formspree, Netlify Forms, a serverless function) if you want messages delivered directly.
- **The certificate PDFs in `assets/docs/`** contain personal ID numbers, so `.gitignore` keeps them out of the repo and out of any deploy made from it. If you upload this folder by hand instead, leave `assets/docs/` out.
- **Credits:** the avatar art is "Adventurer Neutral" by Lisa Wischofsky, CC BY 4.0. The credit in the Home footer must stay wherever that avatar appears. Motion is MIT licensed.
