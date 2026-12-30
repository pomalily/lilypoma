/* HOMEPAGE: builds every section from SITE and PROJECTS. */
(() => {
  const { esc, pad, plate, numberOf, urlOf } = window.UI;
  const S = window.SITE, all = window.PROJECTS, cats = window.CATEGORIES;
  UI.header(); UI.footer();
  document.title = `${S.name} — ${S.role}`;

  /* One project card. Used by every section. */
  const card = (p, image = p.cover, level = "h3") => `
    <article class="card">
      <a href="${urlOf(p)}" data-cursor="View">
        ${plate(image, p.mat)}
        <div class="card__text">
          <span class="card__no">${numberOf(p)}</span>
          <${level} class="card__title"><span>${esc(p.title)}</span></${level}>
          <span class="card__cat">${esc(cats[p.category].title)}</span>
          <p class="card__sum">${esc(p.summary)}</p>
        </div>
      </a>
    </article>`;

  const hero = `
    <section class="hero" id="top">
      <h1 class="hero__title" data-proximity>
        ${S.hero.lines.map((l, i) => `<span class="hero__line hero__line--${i + 1}">${esc(l)}</span>`).join(" ")}
      </h1>
      <div class="hero__meta grid">
        <p class="hero__status">${esc(S.location)}</p> 
        <p class="hero__intro">${esc(S.hero.intro)}</p>
        <p class="hero__approach">${esc(S.hero.approach)}</p>
      </div>
      <div class="hero__plates grid">
        ${plate(S.hero.images[0], "var(--mat-hero)", { eager: true, extra: "hero__main" })}
        ${plate(S.hero.images[1], "var(--mat-hero-2)", { eager: true, extra: "hero__side" })}
      </div>
    </section>`;

  const run = S.disciplines.map((d) => `<span>${esc(d)}</span>`).join("");
  const marquee = `
    <div class="marquee" aria-label="${esc(S.disciplines.join(", "))}">
      <div class="marquee__track" aria-hidden="true"><div>${run}</div><div>${run}</div></div>
    </div>`;

  const featured = all.filter((p) => p.featured);
  const selected = `
    <section class="section" id="work">
      <header class="section__head grid">
        <h2 data-split>Selected work</h2>
        <p>${pad(featured.length)} projects from the full set of ${pad(all.length)}.</p>
      </header>
      <div class="featured grid">${featured.map((p) => card(p)).join("")}</div>
    </section>`;

  /* One section per category, so new categories appear automatically */
  const categories = Object.entries(cats).map(([key, cat]) => {
    const list = all.filter((p) => p.category === key);
    if (!list.length) return "";
    return `
    <section class="section section--${cat.style}" id="${key}">
      <header class="section__head grid">
        <h2 data-split>${esc(cat.title)}</h2>
        <p>${esc(cat.note)} <b>${pad(list.length)}</b></p>
      </header>
      <div class="${cat.style} grid">${list.map((p) => card(p)).join("")}</div>
    </section>`;
  }).join("");

  const A = S.about;
  const about = `
    <section class="section about" id="about">
      <header class="section__head grid"><h2 data-split>About</h2></header>
      <div class="grid">
        <p class="about__statement" data-words>${esc(A.statement)}</p>
      </div>
      <div class="grid about__body">
        <div class="about__portrait">${plate(A.portrait, "var(--mat-hero)")}</div>
        <div class="about__detail">
          <p>${A.background.map((x) => `<p>${esc(x)}</p>`).join("")}</p>
          <!--
          <h3>Experience</h3>
          <ul class="rows">...</ul>
          <h3>What I do</h3>
          <ul class="tags">...</ul>
          -->
        </div>
      </div>
    </section>`;

  const C = S.contact;
  /* One labelled input. "required" fields are checked by the browser before sending. */
  const field = (name, label, type, { required = false, auto = "off" } = {}) => `
    <label class="field">
      <span>${label}${required ? " <em>(required)</em>" : ""}</span>
      <input type="${type}" name="${name}" autocomplete="${auto}" ${required ? "required" : ""}>
    </label>`;
  const form = `
    <form class="form" id="contact-form">
      <fieldset class="form__name">
        <legend>Name</legend>
        ${field("First name", "First Name", "text", { required: true, auto: "given-name" })}
        ${field("Last name", "Last Name", "text", { required: true, auto: "family-name" })}
      </fieldset>
      ${field("email", "Email", "email", { required: true, auto: "email" })}
      ${field("Phone", "Phone", "tel", { auto: "tel" })}
      <fieldset class="form__services">
        <legend>What services are you interested in?</legend>
        ${C.services.map((s) => `<label><input type="checkbox" name="Services" value="${esc(s)}"> ${esc(s)}</label>`).join("")}
      </fieldset>
      <label class="field">
        <span>Project details <em>(required)</em></span>
        <textarea name="Project details" rows="6" required></textarea>
      </label>
      <!-- Hidden trap for spam bots: real visitors leave it empty -->
      <input type="text" name="_honey" class="form__trap" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit" class="form__send">Submit</button>
      <p class="form__status" role="status"></p>
    </form>`;
  const contact = `
    <section class="section contact" id="contact">
      <div class="contact__split">
        ${form}
        <div class="contact__intro">
          <h2 class="contact__title" data-split>${esc(C.heading)}</h2>
          ${C.text.map((x) => `<p>${esc(x)}</p>`).join("")}
          <p>Or email me at <a class="contact__mail" href="mailto:${esc(C.email)}">${esc(C.email)}</a></p>
        </div>
      </div>
      <ul class="contact__links">${C.links.map((l) => `
        <li><a href="${esc(l.url)}" ${/^https?:/.test(l.url) ? 'target="_blank" rel="noopener"' : ""}>
          <span>${esc(l.label)}</span><span>${esc(l.handle)}</span><span aria-hidden="true">↗</span></a></li>`).join("")}
      </ul>
    </section>`;

  document.getElementById("main").innerHTML = hero + marquee + selected + categories + about + contact;
})();
