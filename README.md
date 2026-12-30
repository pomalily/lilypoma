pomalily.github.io 

# Portfolio

Plain HTML, CSS and JavaScript. No build step and nothing to install.

## Run it in VS Code
1. Unzip, then **File → Open Folder** and choose `portfolio`.
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` → **Open with Live Server**.

Without Live Server: double-click `index.html`, or run `python3 -m http.server` in the folder and open http://localhost:8000.

## Where things are
| File | What it controls |
|---|---|
| `js/content.js` | Name, hero, about, contact, social links |
| `js/projects.js` | All projects, categories, galleries, images |
| `css/tokens.css` | Colours, fonts, type scale, grid |
| `css/base.css` | Header, menu, footer, image plates |
| `css/home.css` | Homepage layouts |
| `css/project.css` | Project page layouts |
| `js/contact.js` | Sends the contact form |
| `js/core.js` | Shared header, footer and image plate |
| `js/home.js`, `js/project.js` | Page templates |
| `js/motion.js` | All animation and smooth scrolling |
| `index.html`, `project.html` | Page shells; every project uses `project.html?id=...` |
| `assets/images/` | Your work, one folder per project |

## Replace a placeholder
1. Put the file in the project's folder, e.g. `assets/images/catalog/cover.jpg`.
2. In `js/projects.js`, add the path as the third value:
   `img("Cover", "3/4", "assets/images/catalog/cover.jpg")`
3. Set the second value to your image's proportion (width/height), or the image is cropped to fit.

`cover` is the card on the homepage, `hero` is the top of the project page, `gallery` holds the rest.
Homepage hero and portrait images are in `js/content.js`.
Videos: use an `.mp4` or `.webm` path. They loop muted while on screen.
Export for the web: JPG or WebP about 2000px wide, ideally under 400 KB; video under about 8 MB.

## Edit text
Search for `[` to find bracketed placeholders (year, role, tools, job history, location).
Sample sentences are placeholders too: replace `summary`, `context`, `decisions` and `process` in
`js/projects.js` (`PROCESS` is shared by all projects until you give one its own `process: [...]`),
and the text in `js/content.js`. Replace the `"#"` social links.
Update the `<title>` and `<meta name="description">` in both HTML files.

## Contact form
Messages are emailed by [FormSubmit](https://formsubmit.co) (free, no account).
1. The form only works from a web server (Live Server or your live site), not a double-clicked file.
2. Submit it once yourself. FormSubmit emails you a confirmation link: click it (check spam).
3. Submit again to make sure the message arrives. Repeat this check on your live domain.
4. Optional: paste the random code FormSubmit sends you into `formKey` in `js/content.js`, and clear `email`
   if you don't want your address shown (then remove the "Or email me" line in `js/home.js` and the menu link in `js/core.js`).

Text, services and subject line are in `js/content.js`; panel colours in `css/tokens.css`; code in `js/contact.js`.
Messages pass through FormSubmit's servers.

## Projects
- **Add:** copy a `{ ... }` block in `js/projects.js`, change `id` (unique, no spaces), edit the rest.
- **Remove / reorder:** delete or move blocks. Numbers and previous/next update.
- **Feature:** `featured: true`. Layout is designed around four.
- **Category:** set `category`. A new entry in `CATEGORIES` creates a new homepage section (no nav link).
- **Page variant:** `layout` is `wide`, `split`, `centered` or `stacked`.
- **Gallery:** add, remove or reorder blocks: `full`, `two`, `three`, `split`, `editorial`, `mosaic`, `type`, `colors`, `stills`, `reel`.

## Colours and fonts
- Page colours: `:root` in `css/tokens.css`. Project colours: `mat` in `js/projects.js`.
- Body type is **Avenir Next** where installed (Apple devices). Elsewhere it falls back to Nunito Sans.
  To give every visitor Avenir Next, buy a web licence, add the `.woff2` to `assets/fonts`, and add an
  `@font-face` in `css/tokens.css`; put its family name first in `--font-body`.
- Headlines use Bricolage Grotesque: change the `"Display"` `@font-face` file and `--font-display`.

## Grid
12 columns (6 on tablet, 4 on phone). Change `--columns`, `--gutter`, `--margin`, `--space`, `--mat-pad`
in `css/tokens.css`. Card positions are the `grid-column` rules in `css/home.css`.

## How the motion works
- `js/motion.js`: `SETTINGS` at the top sets scroll smoothness, reveal distance, speed and marquee pace.
- Lenis runs on GSAP's ticker (`autoRaf: false`) and calls `ScrollTrigger.update` on each scroll.
- With "reduce motion" switched on, smooth scrolling and animations are off.
- Touch devices keep native scrolling and skip pointer effects.

## Credits and licences
- GSAP 3.15.1 (ScrollTrigger, SplitText): GreenSock standard licence, https://gsap.com/standard-license
- Lenis 1.3.32: MIT (`assets/vendor/LENIS-LICENSE.txt`)
- Fonts: SIL Open Font License (`assets/fonts/OFL-*.txt`)
- Interaction ideas from React Bits, rewritten in vanilla JavaScript.

## Before publishing
Add real images and text, page titles, a social preview image and a real favicon.
Project pages share one HTML file, so link previews on social media will not differ per project. 