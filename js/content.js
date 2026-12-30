/* =====================================================================
   SITE CONTENT: Lily Poma, intro, about and contact details.
   Edit the text between quotes. Square brackets mark placeholders.
   Project text and images live in js/projects.js.
   ===================================================================== */
window.SITE = {
  name: "Lily Poma",
  role: "Graphic Designer",
  location: "Riverside, CA",
  // availability: "Available for select work",

  hero: {
    /* Two headline lines. Keep each under about 16 characters so it stays large. */
    lines: ["Graphic design,", "set in motion."],
    intro: "I design motion graphics for live sports broadcasts, combining strong visuals with precise animation to communicate player information, scores, and replays. My work balances visual impact with readability and timing, ensuring graphics remain clear and effective in the fast-paced environment of live television.", 
    //approach: "My approach: find the one idea a project needs, build a system around it, then let it move. Replace with your own creative point of view.",
    /* Large images under the headline. Put a path in src, e.g. "assets/images/home/hero-1.jpg" */
    images: [
      { label: "Highlight Reel", ratio: "16/10", src: ""}, /* add video here */
      { label: " ", ratio: "4/3", src: "" } /* add image here */
    ]
  },

  /* Words in the scrolling band under the hero */
  disciplines: ["Branding", "Typography", "Editorial", "Motion", "Art direction", "Photography"],

  about: {
    statement: "From technology to visual storytelling, my goal is to create designs that are both intentional and engaging. Through motion, experimentation, and thoughtful design, I strive to bring ideas to life in meaningful and creative ways.",
    background: [
      "I’m Lily Poma, a graphic design student concentrating in motion design, with a passion for bringing ideas to life through visual storytelling. With interests in both technology and creativity, I approach design by balancing minimalism with experimentation, creating work that feels both visually engaging and intentional.",

      "I began my academic journey studying computer science, where I developed an interest in the intersection of technology, user interface, and creative expression. As I continue exploring graphic design and motion, I enjoy experimenting with movement, typography, layout, and visual elements to discover new ways to communicate ideas.",

      "One of my strengths is combining creativity with thoughtful problem-solving. I value exploration, embrace new challenges, and enjoy finding ways to make my designs feel purposeful and visually compelling. My goal is to continue growing as a designer while creating meaningful work that communicates ideas, captures attention, and brings stories to life through movement and interaction."
    ], 
    portrait: { label: "Portrait", ratio: "4/5", src: "assets/images/brand/professional photo.jpg" },
    experience: [
      { years: "[20XX–Now]", title: "[Job title]", place: "[Studio or company]" },
      { years: "[20XX–20XX]", title: "[Job title]", place: "[Studio or company]" },
      { years: "[20XX]", title: "[Degree or programme]", place: "[School]" }
    ],
    services: ["Identity systems", "Type and lettering", "Editorial layout", "Motion graphics", "Broadcast packages"]
  },

  contact: {
    heading: "Let’s Work Together",
    /* Paragraphs beside the form */
    text: [
      "Tell me a little about who you are and what you hope to accomplish through our collaboration!",
      "I’d love to learn more about your goals, ideas, and vision so we can create something that truly represents you and your brand.",
      "Please include your name, brand or business name, and any details or inspiration that will help me get to know you better — the more I understand your story, the better I can design something that fits you perfectly.",
      "Let’s make something meaningful together!"
    ],
    /* Your address: shown on the site, and where form messages are sent */
    email: "pomalily58@gmail.com",
    /* Form delivery (formsubmit.co). After you confirm your address, FormSubmit
       emails you a random code: paste it here to keep your address out of the
       form request. Leave "" to send using the email above. */
    formKey: "",
    formSubject: "New portfolio enquiry",
    /* Checkbox choices. Rename to your real services. */
    services: ["Basic service", "Intermediate service", "Advanced service"],
    links: [
      /* Replace "#" with your profile URLs. Add or delete lines freely. */
      { label: "Instagram", handle: "@lilypomadesign", url: "https://www.instagram.com/lilypomadesign/?hl=en" },
      { label: "LinkedIn", handle: "in/poma-lily", url: "https://www.linkedin.com/in/poma-lily/" },
      /*{ label: "Behance", handle: "be/yourname", url: "#" }, */ 
      /*{ label: "Vimeo", handle: "vimeo/yourname", url: "#" } */ 
    ]
  }
};
