/* ==========================================================================
   SITE SETTINGS  —  edit this when something about YOU or the SITE changes.
   (Adding a project does NOT happen here; that's data/projects.js.)
   ========================================================================== */

window.SITE = {
  name: "Lily Poma",
  email: "pomalily58@gmail.com",
  phone: "+1 (909) 684-5034", 
  instagram: "@lilypomadesign", 
  linkedin: "www.linkedin.com/in/poma-lily", 
  location: "Redlands, California",

  /* Main navigation. The logo in the corner is the "Home" link. */
  nav: [ 
    { label: "Work",    href: "work.html", page: "work" },
    { label: "About",   href: "index.html#about" },
    { label: "Contact", href: "index.html#contact" }
  ],

  social: [
    { label: "Instagram", href: "https://www.instagram.com/lilypomadesign/?hl=en" }
  ],

  /* DISCIPLINES — the "what kind of work is it" filters.
     A project can have several. Only disciplines that at least one project
     uses will show up as filter buttons, so extra entries cost nothing.
     `id` is what you write inside projects.js; `label` is what visitors see. */
  disciplines: [
    { id: "branding",     label: "Branding" },
    { id: "typography",   label: "Typography" },
    { id: "editorial",    label: "Editorial" },
    { id: "packaging",    label: "Packaging" },
    { id: "motion",       label: "Motion" },
    { id: "sports",       label: "Sports Graphics" },
    { id: "photography",  label: "Photography" },
    { id: "experimental", label: "Experimental" }
  ],

  /* COLLECTIONS — the "which bigger idea does it belong to" groupings.
     A project can belong to several (or none). A collection only appears on
     the site once at least one project uses it. */
  collections: [
    {
      id: "athletics",
      title: "Athletics Visual System",
      description: "Motion graphics for sports broadcasts and game days: the moving pieces that make an athletic event feel like one cohesive production."
    },
    {
      id: "brand-worlds",
      title: "Brand Worlds",
      description: "Full identities built from the logo outward: typography, color, packaging and editorial pieces working together as one brand."
    },
    {
      id: "type-studies",
      title: "Type Studies",
      description: "Letterforms, systems and experiments: exploring how type carries personality and meaning."
    }
  ]
};
