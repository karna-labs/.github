# The KARNA logo

<img src="labs/icon.svg" width="96" height="96" alt="KARNA Labs">

## The mark

The mark is a **K** drawn from two things: a stem, and **a sun whose two
rays are the arms of the K**.

KARNA is named after Karna, the son of the Sun. The interface of KARNA OS,
the Udaya design, is built from the same images: a sky, a sun and the
ground. On the device the sun is the assistant. In the mark the sun is the
joint that holds the letter together.

On a tile, the mark stands above the sea at sunset: a band of Ink Black
under a curved horizon lit along its edge, the sun's path on the water, and
the sun's glow behind the mark.

## One family

Everything KARNA Labs builds uses the same K and the same sun. Each product
cuts a figure of its own out of the sun, and its tile takes one colour of
the palette.

| | Product | Figure in the sun | State |
|---|---|---|---|
| <img src="labs/icon.svg" width="48" alt=""> | **KARNA Labs**, the organisation | the whole sun | |
| <img src="os/icon.svg" width="48" alt=""> | **KARNA OS**, the operating system (`karna`) | the horizon: the sun rising | |
| <img src="core/icon.svg" width="48" alt=""> | **KARNA Core**, the core of the system (`core`) | a ring around a core | |
| <img src="apps/icon.svg" width="48" alt=""> | **KARNA Apps**, the apps (`apps`) | four tiles | |
| <img src="website/icon.svg" width="48" alt=""> | **KARNA Website**, the website (`website`) | a globe | |
| <img src="tools/icon.svg" width="48" alt=""> | **KARNA Tools**, the `karna` command-line tool (`tools`) | a prompt | Planned |
| <img src="ide/icon.svg" width="48" alt=""> | **KARNA IDE** (`ide`) | code brackets | Planned |

The marks of the two planned products are drawn so that the family is
complete. The products themselves do not exist yet.

## Files

Each product has a folder of its own with the same files:

| File | What it is | Use it |
|---|---|---|
| `icon.svg`, `icon-512.png` | The mark on its tile, rounded | App icons, avatars, cards |
| `icon-square.svg` | The tile filling its square | Where the platform rounds the corners itself |
| `icon-maskable.svg` | The tile filling its square, the mark inside the middle 80 per cent | Maskable web-app icons |
| `logo-dark.svg` | The mark, "KARNA" and the product's name, for dark grounds | README headers, slides |
| `logo-light.svg` | The same, for light grounds | |
| `mark-dark.svg`, `mark-light.svg` | The mark alone, light or dark K | Small spaces |
| `mark-current.svg` | The mark alone, its K in the colour of the text around it | Inline in web pages |

Besides:

- `labs/avatar.svg` and `labs/avatar-500.png`: the organisation's avatar
  on GitHub.
- `wordmark-dark.svg` and `wordmark-light.svg`: the plain mark and
  "KARNA", where the product is clear from the context.
- `web/`: the website's favicon, app icons and link preview, rendered from
  the KARNA OS tile.

In a README on GitHub, use the tile (`icon.svg`) above the heading. It reads
on both of GitHub's themes. A `logo-dark.svg` or `logo-light.svg` chosen
with `prefers-color-scheme` follows the reader's system setting, not their
GitHub theme, so it can land on the wrong ground:

```html
<img src="icon.svg" width="72" height="72" alt="KARNA OS">
```

## Colours

The palette is **Ocean Sunset**: midnight blues and sunlit gold meet fiery
oranges.

| Name | Hex | Used for |
|---|---|---|
| Ink Black | `#001219` | The K on light grounds; the sea; the depth of every tile |
| Dark Teal | `#005F73` | The KARNA OS tile |
| Dark Cyan | `#0A9396` | The KARNA Apps tile |
| Pearl Aqua | `#94D2BD` | Secondary text and links on the website |
| Wheat | `#E9D8A6` | The K on dark grounds; text on the website |
| Golden Orange | `#EE9B00` | The top of the sun, its glow, the horizon, the product's name on dark grounds |
| Burnt Caramel | `#CA6702` | The KARNA Website tile |
| Rusty Spice | `#BB3E03` | The bottom of the sun; the KARNA Tools tile; the product's name on light grounds |
| Oxidized Iron | `#AE2012` | The KARNA Core tile |
| Brown Red | `#9B2226` | The KARNA IDE tile |

Each tile is a gradient from its colour at the top left to a deep shade of
it at the bottom right:

| Product | Hex |
|---|---|
| Labs | `#0A2A35` to `#001219` |
| OS | `#005F73` to `#001219` |
| Core | `#AE2012` to `#2A0806` |
| Apps | `#0A9396` to `#002A30` |
| Website | `#CA6702` to `#3A1A00` |
| Tools | `#BB3E03` to `#330F00` |
| IDE | `#9B2226` to `#26070A` |

## Using the mark

- Keep the K and the sun together, in these colours, and do not stretch,
  rotate or outline them.
- Leave space around the mark of at least the width of its stem.
- Below 24 pixels, use the tile (`icon.svg`); the figure in the sun
  disappears at that size, and the tile still reads.
- The lettering is IBM Plex Sans, SemiBold for "KARNA" and Regular for the
  product's name, turned into outlines so no font is needed to show it.

No policy on the use of the project's name and logo by others has been
written yet; until one is, ask the maintainers. The Apache License 2.0,
which the project's source is under, does not grant the use of the name or
the logo.

## Drawing and rendering

The SVG files are drawn by `make-brand.mjs`; nothing is drawn by hand. The
PNG files are rendered from them by `render.mjs` with Google Chrome in
headless mode.

```bash
npm install
PLEX_DIR=/path/to/ibm-plex-sans/files npm run draw
PLEX_DIR=/path/to/ibm-plex-sans/files npm run render
```

`PLEX_DIR` is a folder holding the IBM Plex Sans files named
`ibm-plex-sans-latin-<weight>-normal.woff`, as the npm package
`@fontsource/ibm-plex-sans` has them in its `files` folder. In a clone of
the main `karna` repository with the website's packages installed, the
default finds them. `CHROME` names the Chrome executable if it is not in
the usual place.

The website copies the files it uses with
`node scripts/make-assets.mjs --brand-only`.

IBM Plex Sans is licensed under the SIL Open Font License 1.1, which allows
its outlines in a logo.
