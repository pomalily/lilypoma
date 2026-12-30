/* =====================================================================
   PROJECT DATA: the single source for cards, project pages and
   previous/next links. Nothing about a project is written anywhere else.

   ADD a project     copy one { ... } block, give it a new unique "id".
   REMOVE a project  delete its block.
   REORDER           move blocks. Numbering and prev/next follow this order.
   RECATEGORISE      change "category" to a key from CATEGORIES.
   FEATURE           set "featured: true" to show it in Selected work.

   IMAGES: every image is  { label, ratio, src }.
     src: ""                                  -> black placeholder
     src: "assets/images/catalog/cover.jpg"   -> your image
     src: "assets/images/replay/loop.mp4"     -> muted looping video
   "ratio" is width/height. Add "contain" after a path to show a file uncropped.
   "mat" is the colour around each image.

   GALLERY BLOCKS (mix and repeat in any order):
     full, two, three, split (large + small), editorial (images + note),
     mosaic (mockups/applications), type (live type specimen),
     colors (palette), stills (frames with timecodes), reel (video)
   ===================================================================== */

/* "style" picks the home-page layout: "catalogue" or "screens" (dark, 16:9) */
window.CATEGORIES = {
  graphic: { title: "Graphic Design", note: "Identity, packaging, editorial and type.", style: "catalogue" },
  motion:  { title: "Motion Design",  note: "Broadcast graphics, transitions and sports packages.", style: "screens" }
};

/* Small helper: img("Label", "4/5", "optional/path.jpg") */
const img = (label, ratio = "4/3", src = "", fit = "cover") => ({ label, ratio, src, fit });

/* Placeholder process text shared by every project. Override per project. */
const PROCESS = [
  { step: "Research", text: "What you looked at, who the audience is and the constraint that shaped the work." },
  { step: "System", text: "The core idea and the rules for type, colour, grid and movement." },
  { step: "Application", text: "How the system behaves across real touchpoints, and what you refined." }
];

window.PROJECTS = [
  {
    id: "airline-branding", title: "Airline Branding", category: "graphic", featured: false,
    mat: "#D3D3D3", layout: "wide", 
    summary: "An identity system for an airline, from livery to boarding pass.",
    year: "2025", role: "Brand Designer", tools: "Illustrator, InDesign, Photoshop",
    context: "This airline branding project was developed as part of a class assignment, exploring how visual identity can shape the experience and personality of an airline. From the logo and typography to the color palette and supporting brand elements, every detail was thoughtfully designed to create a cohesive and recognizable identity. The goal was to build a brand that captures the excitement of travel while communicating a strong sense of personality, trust, and adventure.",
    decisions: "NEED TO FINISH!! Explain the mark, the colour logic and how the system holds together at aircraft and ticket size.",
    cover: img("Luma Air", "16/10"), hero: img("Aircraft Demos", "21/9", "assets/images/airline-branding/PlaneDemo.jpg"),
    gallery: [ 
      { type: "split", images: [
        img("Primary logo", "4/3", "assets/images/airline-branding/PrimaryLogo.svg"),
        img("Logo mark", "4/3", "assets/images/airline-branding/LogoMark.svg", "contain") ] }, 
      { type: "colors", colors: ["#4b1217", "#7ebcc9", "#ffffff"] },
      { type: "three", images: [
        img("Boarding pass", "4/3", "assets/images/airline-branding/BoardingPass.jpg", "contain"),  
        img("Luggage tag", "4/3", "assets/images/airline-branding/Suitcase.jpg", "contain"), 
        img("Advertisments", "4/3", "assets/images/airline-branding/Advertisments.webp", "contain") ] } 
      /*{ type: "full", images: [
        img("Airport signage mockup", "16/9", "assets/images/airline-branding/signage.jpg")] },
      { type: "mosaic", images: [
        img("Seat-back card", "4/3", "assets/images/airline-branding/seat-card.jpg"),
        img("App screen", "4/3", "assets/images/airline-branding/app.jpg"),
        img("Cup and napkin", "4/3", "assets/images/airline-branding/cup.jpg"),
        img("Billboard", "16/9", "assets/images/airline-branding/billboard.jpg") ] } */ 
    ]
  },

  {
    id: "beverage-branding", title: "Beverage Branding", category: "graphic", featured: true,
    mat: "#d6a895", layout: "split",
    summary: "Packaging and identity for a drink, built to stand out on a shelf.",
    year: "2025", role: "Brand Designer", tools: "Illustrator, Photoshop, InDesign",
    context: "This beverage branding project explores the connection between visual identity and product experience. Through thoughtful design choices, including logo development, typography, color, and packaging, the goal was to create a distinctive brand that captures the personality of the product and stands out on the shelf. Every element works together to create a cohesive identity that connects with its intended audience.",
    decisions: "Explain flavour coding, label hierarchy and material or finish choices.",
    cover: img("Oak Coffee", "4/3"), hero: img("Product family", "16/10", ""),
    gallery: [
      { type: "three", images: [img("Flavour 01", "4/3"), img("Flavour 02", "4/3"), img("Flavour 03", "4/3")] },
      { type: "editorial", note: "A note on the label grid: what stays fixed between flavours and what is allowed to change.", images: [img("Flat label artwork", "3/2"), img("Finish close-up", "4/3")] },
      { type: "full", images: [img("Shelf mockup", "21/9")] },
      { type: "two", images: [img("Multipack", "4/3"), img("Poster", "4/3")] }
    ]
  },
  {
    id: "catalog", title: "Catalog", category: "graphic", featured: false,
    mat: "#c4c2b8", layout: "stacked",
    summary: "A printed catalogue with a flexible grid and a clear reading order.",
    year: "[Year]", role: "[Your role]", tools: "[InDesign, Photoshop]",
    context: "Describe what is catalogued, the page count, format and print process.",
    decisions: "Explain the column grid, pacing between spreads and typographic hierarchy.",
    cover: img("Cover", "4/3"), hero: img("Open spread", "3/2"),
    gallery: [
      { type: "two", images: [img("Front cover", "4/3"), img("Back cover", "4/3")] },
      { type: "full", images: [img("Spread 01", "2/1")] },
      { type: "full", images: [img("Spread 02", "2/1")] },
      { type: "split", reverse: true, images: [img("Product grid spread", "4/3"), img("Folio detail", "4/3")] },
      { type: "three", images: [img("Spread 03", "4/3"), img("Spread 04", "4/3"), img("Spread 05", "4/3")] }
    ]
  },
  {
    id: "goodglyphs", title: "Goodglyphs", category: "graphic", featured: true,
    mat: "#b9b3d2", layout: "centered",
    summary: "A collection of glyphs exploring shape, rhythm and character.",
    year: "[Year]", role: "[Your role]", tools: "[Glyphs, Illustrator]",
    context: "Describe the idea behind Goodglyphs and the rules you set yourself.",
    decisions: "Explain the drawing grid, stroke logic and which characters were hardest.",
    cover: img("Glyph poster", "4/3"), hero: img("Glyph poster", "16/9"),
    gallery: [
      { type: "type", word: "Gg&?", line: "Placeholder specimen: set this in your own font." },
      { type: "mosaic", images: [img("Glyph 01", "4/3"), img("Glyph 02", "4/3"), img("Glyph 03", "4/3"), img("Glyph 04", "4/3")] },
      { type: "full", images: [img("Full character set", "16/9")] },
      { type: "two", images: [img("Tote application", "4/3"), img("Sticker sheet", "4/3")] }
    ]
  },
  {
    id: "type-deck", title: "Type Deck", category: "graphic", featured: false,
    mat: "#d3c682", layout: "split",
    summary: "A deck of cards that teaches typography one idea at a time.",
    year: "[Year]", role: "[Your role]", tools: "[InDesign, Illustrator]",
    context: "Describe who the deck is for and how the cards are meant to be used.",
    decisions: "Explain the card system, suit or category logic and print finishing.",
    cover: img("Card fan", "4/3"), hero: img("Deck and box", "3/2"),
    gallery: [
      { type: "mosaic", images: [img("Card front A", "4/3"), img("Card front B", "4/3"), img("Card front C", "4/3"), img("Card back", "4/3")] },
      { type: "split", images: [img("Box packaging", "4/3"), img("Booklet", "4/3")] },
      { type: "full", images: [img("All cards laid out", "16/9")] }
    ]
  },
  {
    id: "typespecimen", title: "Typespecimen", category: "graphic", featured: true,
    mat: "#a9bca8", layout: "stacked",
    summary: "A specimen that shows a typeface at work, from display to caption.",
    year: "[Year]", role: "[Your role]", tools: "[InDesign, Glyphs]",
    context: "Name the typeface, its history and why you chose it.",
    decisions: "Explain the size scale, the sample copy and how each spread tests the type.",
    cover: img("Specimen cover", "4/3"), hero: img("Specimen poster", "3/2"),
    gallery: [
      { type: "type", word: "Aa", line: "Sphinx of black quartz, judge my vow." },
      { type: "two", images: [img("Poster 01", "4/3"), img("Poster 02", "4/3")] },
      { type: "editorial", note: "A note on hierarchy: which weights carry headlines and which carry long reading.", images: [img("Waterfall spread", "3/2"), img("Glyph detail", "4/3")] },
      { type: "full", images: [img("Booklet spread", "2/1")] }
    ]
  },
  {
    id: "game-day-matchup", title: "Game Day Matchup", category: "motion", featured: true,
    mat: "#c99f9c", layout: "wide",
    summary: "An animated matchup graphic that sets two teams against each other.",
    year: "[Year]", role: "[Your role]", tools: "[After Effects, Illustrator]",
    context: "Describe the broadcast or social setting and what the viewer must read first.",
    decisions: "Explain the timing, team colour handling and how the layout adapts.",
    cover: img("Matchup still", "16/9"), hero: img("Matchup loop", "16/9"),
    gallery: [
      { type: "stills", images: [img("Build in", "16/9"), img("Teams enter", "16/9"), img("Lock up", "16/9"), img("Out", "16/9")] },
      { type: "reel", images: [img("Full animation", "16/9")] },
      { type: "three", images: [img("Story format", "16/9"), img("Alt matchup", "16/9"), img("Countdown", "16/9")] }
    ]
  },
  {
    id: "rollout-scoreboard", title: "Rollout Scoreboard", category: "motion", featured: false,
    mat: "#9cb8b6", layout: "split",
    summary: "A scoreboard that unfolds on air and stays legible at a glance.",
    year: "[Year]", role: "[Your role]", tools: "[After Effects, Cinema 4D]",
    context: "Describe where the scoreboard appears and the data it has to carry.",
    decisions: "Explain the rollout mechanic, number styling and state changes.",
    cover: img("Scoreboard still", "16/9"), hero: img("Rollout loop", "16/9"),
    gallery: [
      { type: "full", images: [img("On-screen mockup", "16/9")] },
      { type: "stills", images: [img("Closed", "16/9"), img("Rolling", "16/9"), img("Open", "16/9")] },
      { type: "two", images: [img("Score change", "16/9"), img("Final score", "16/9")] },
      { type: "editorial", note: "A note on legibility: minimum sizes, contrast and safe areas.", images: [img("Layout guides", "3/2"), img("Numeral detail", "16/9")] }
    ]
  },
  {
    id: "replay-wipe", title: "Replay Wipe / Transitions", category: "motion", featured: false,
    mat: "#b5a8c3", layout: "centered",
    summary: "Stingers and wipes that carry the brand between live and replay.",
    year: "[Year]", role: "[Your role]", tools: "[After Effects]",
    context: "Describe the package and the moments each transition is used.",
    decisions: "Explain duration, the cut point, easing and alpha delivery.",
    cover: img("Wipe mid-frame", "16/9"), hero: img("Transition reel", "21/9"),
    gallery: [
      { type: "stills", images: [img("Frame 01", "16/9"), img("Frame 02", "16/9"), img("Cut point", "16/9"), img("Frame 04", "16/9"), img("Frame 05", "16/9")] },
      { type: "two", images: [img("Wipe variant A", "16/9"), img("Wipe variant B", "16/9")] },
      { type: "reel", images: [img("All transitions", "16/9")] }
    ]
  },
  {
    id: "starting-lineups", title: "Starting Lineups", category: "motion", featured: false,
    mat: "#c0b398", layout: "stacked",
    summary: "Player introductions with a repeatable, data-ready animation system.",
    year: "[Year]", role: "[Your role]", tools: "[After Effects, Photoshop]",
    context: "Describe the sport, the roster size and how operators swap players.",
    decisions: "Explain the template structure, photo treatment and name hierarchy.",
    cover: img("Lineup still", "16/9"), hero: img("Lineup loop", "16/9"),
    gallery: [
      { type: "three", images: [img("Player card 01", "16/9"), img("Player card 02", "16/9"), img("Player card 03", "16/9")] },
      { type: "full", images: [img("Full lineup", "16/9")] },
      { type: "stills", images: [img("Name in", "16/9"), img("Portrait", "16/9"), img("Stats", "16/9"), img("Exit", "16/9")] }
    ]
  }
].map((p) => ({ process: PROCESS, ...p }));  