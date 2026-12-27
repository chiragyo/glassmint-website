# Glassmint website

The landing page, widget gallery and 25 guides for Glassmint. Plain HTML, CSS and a little JavaScript, built by Node 18 or later. There is nothing to install.

## Commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the site into `dist/` |
| `npm run serve` | Shows `dist/` at http://localhost:4174 |
| `npm run check` | Builds, then checks links, images, headings, descriptions, sitemap and structured data |
| `npm run release` | The same, and also fails while a setting below is unfinished |
| `npm run deploy` | Checks, then publishes `dist/` to the `gh-pages` branch of `origin`. Commit first |

## Before going public

Everything is in `site.config.json`.

1. `siteUrl`: the final address, without a slash at the end. Canonicals, the sitemap and share images use it.
2. `legal`: developer name, contact email and date. The privacy and terms pages are hidden from search engines until all three are filled in.
3. After the first deploy, choose the `gh-pages` branch under Settings, Pages in the GitHub repository.

On GitHub Pages under a subfolder, search engines do not read `robots.txt`, because they only look for it at the root of a domain. Submit `sitemap.xml` in Search Console yourself. With a custom domain it works as normal.

## On launch day

Set `play.live` to `true` and deploy. Every "Coming to Google Play" button becomes a Google Play link, and the download page and structured data change with it. Check that the listing opens first.

## When the app changes

- `app.version` in `site.config.json`.
- `src/data/site.json`: counts, Sets, styles and questions.
- `src/data/looks.json`: the 150 designs, with name, size and free or Pro.

## Adding a guide

Copy a file in `src/posts/`. The file name becomes the address. The part at the top is JSON and holds the title, description, main keyword, topic, picture and questions. The rest is Markdown, with three extras:

    [[widgets: clock_seconds clock_hms | Caption]]
    [[shot: studio | Alt text | Caption]]
    [[styles: liquid frosted | Caption]]

Each guide also needs a 1200 x 630 share picture at `src/assets/og/p-<file name>.jpg`. `npm run check` tells you if it is missing. Read `SEO-STRATEGY.md` before choosing a keyword.

## Where the pictures come from

- `img/app`: captures of the app and real home screens on Android 16. The status bar was set with Android's demo mode.
- `img/w`, `img/sets`, `img/styles`: drawn by the app's own code with sample data.
- `img/walls`: the app's wallpapers.

Fonts are Outfit and Inter, both under the SIL Open Font License.
