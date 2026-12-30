<h1>TheGPWorx</h1>
<h3>Gunpla . Games . More</h3>

The personal portfolio of Gerard Paul Labitad, a web developer from Batangas, Philippines. TheGPWorx is also my brand for the kid in me: building Gunpla (Gundam plastic models), playing video games and making things for the web.

**Live site: https://thegpworx.github.io/thegpworx/**

## What's on the site

- **Home**: a pixel-art, single-scroll resume with an intro, skills, projects and contact, in dark and light themes.
- **[Projects](https://thegpworx.github.io/thegpworx/projects)**: web and mobile work from 2012 to today, each with its own page. Recent ones:
  - **Pulsebar**: turns a sound recording into an audio visualizer video
  - **Compendeon**: a retro pixel-style Pokémon dex (unofficial fan project)
  - **Lotto Lab PH**: a tap-to-generate lotto number app for Android, based on past draws
  - **OnionLens**: an Android camera for stop-motion animation
  - **Pocketeer**: a budget and expense tracker for iOS and Android
- **[Pulsebar web tool](https://thegpworx.github.io/thegpworx/tools/pulsebar)**: makes an MP4 from a recording of up to 2 minutes, right in the browser. Nothing is uploaded. Export needs a recent Chrome, Edge or Safari.
- **App privacy policies**: [Pulsebar](https://thegpworx.github.io/thegpworx/pulsebar/privacy/), [OnionLens](https://thegpworx.github.io/thegpworx/onionlens/privacy/), [Lotto Lab PH](https://thegpworx.github.io/thegpworx/lottolabph/privacy/) and [Pocketeer](https://thegpworx.github.io/thegpworx/pocketeer/privacy/) (with [terms](https://thegpworx.github.io/thegpworx/pocketeer/terms/)).

## Built with

- [Angular 22](https://angular.dev) with standalone components and signals
- [Tailwind CSS 3](https://v3.tailwindcss.com)
- [Mediabunny](https://mediabunny.dev) for encoding video in Pulsebar
- GitHub Pages for hosting. There is no backend.

## Running it locally

Needs Node 22.22.3 or later in the 22 line, 24.15 or later in the 24 line, or 26 and up.

```sh
npm install
npm start
```

Then open http://localhost:4200.

| Command | What it does |
|---|---|
| `npm start` | Runs the dev server |
| `npm run build` | Makes a production build in `dist/thegpworx/browser` |
| `npm test` | Runs the unit tests (needs Chrome) |
| `npm run deploy` | Builds the site and publishes it to the `gh-pages` branch |

## Where things live

```
src/app/
  data/      project, profile and tech logo content
  layout/    header, footer, pixel background, back-to-top button
  pages/     home, projects, project detail, 404
  shared/    components used by more than one page
  tools/     interactive tools, one folder each
src/assets/images/projects/<slug>/       screenshots for each project
src/{pulsebar,onionlens,lottolabph,pocketeer}/  static privacy policy and terms pages
```

To add a project, add an entry to `src/app/data/projects.ts` and put its screenshots in `src/assets/images/projects/<slug>/`.

## Find me

- YouTube: [@TheGPWorx](https://www.youtube.com/@TheGPWorx)
- Instagram: [@theGPWorx](https://instagram.com/theGPWorx)
- X: [@theGPWorx](https://x.com/theGPWorx)
- Facebook: [thegpworx](https://www.facebook.com/thegpworx)
- LinkedIn: [thegpworx](https://www.linkedin.com/in/thegpworx/)
- GitHub: [TheGPWorx](https://github.com/TheGPWorx)

## Credits

Interface icons are from [Pixelarticons](https://pixelarticons.com) (MIT, Gerrit Halfmann). Tech and brand logos are from [Simple Icons](https://simpleicons.org).
