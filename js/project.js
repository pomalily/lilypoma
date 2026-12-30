/* PROJECT PAGE TEMPLATE: reads ?id= from the address and builds the page. */
(() => {
  const { esc, pad, plate, numberOf, urlOf } = window.UI;
  const all = window.PROJECTS, main = document.getElementById("main");
  UI.header(); UI.footer();

  const id = new URLSearchParams(location.search).get("id");
  const i = all.findIndex((p) => p.id === id);
  const p = all[i];
  if (!p) {
    main.innerHTML = `<section class="missing"><h1>Project not found</h1>
      <p><a href="index.html#work">Return to all work</a></p></section>`;
    return;
  }
  const cat = window.CATEGORIES[p.category];
  document.title = `${p.title} — ${window.SITE.name}`;
  document.body.style.setProperty("--project", p.mat);

  const pl = (image) => plate(image, p.mat);
  const all_ = (b) => b.images.map(pl).join("");

  /* GALLERY BLOCKS. Add a new layout by adding a function here
     and a matching .g-name rule in css/project.css. */
  const blocks = {
    full:  (b) => `<div class="g g-full">${all_(b)}</div>`,
    two:   (b) => `<div class="g g-two grid">${all_(b)}</div>`,
    three: (b) => `<div class="g g-three grid">${all_(b)}</div>`,
    split: (b) => `<div class="g g-split grid ${b.reverse ? "is-reversed" : ""}">${all_(b)}</div>`,
    mosaic:(b) => `<div class="g g-mosaic grid">${all_(b)}</div>`,
    editorial: (b) => `<div class="g g-editorial grid">${pl(b.images[0])}<p class="g__note">${esc(b.note)}</p>${b.images[1] ? pl(b.images[1]) : ""}</div>`,
    type: (b) => `<div class="g g-type">
        <p class="g-type__word" data-proximity>${esc(b.word)}</p>
        <p class="g-type__set">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 &amp; ! ? @</p>
        <p class="g-type__line">${esc(b.line)}</p></div>`,
    colors: (b) => `<ul class="g g-colors">${b.colors.map((c) => {
        const n = parseInt(c.slice(1), 16);
        const light = (n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 140;
        return `<li style="background:${esc(c)};color:${light ? "#111" : "#fff"}"><span>${esc(c.toUpperCase())}</span></li>`;
      }).join("")}</ul>`,
    stills: (b) => `<ol class="g g-stills">${b.images.map((m, n) => `<li>${pl(m)}<span class="g-stills__tc">00:00:${pad(n)}:00</span></li>`).join("")}</ol>`,
    reel: (b) => `<div class="g g-reel">${pl(b.images[0])}<div class="g-reel__bar" aria-hidden="true"><i></i></div></div>`
  };

  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  const step = (q, dir) => `
    <a class="pager__link" href="${urlOf(q)}" style="--mat:${esc(q.mat)}">
      <span class="pager__dir">${dir}</span>
      <span class="pager__title">${esc(q.title)}</span>
      <span class="pager__band" aria-hidden="true"><span>${`<b>${esc(q.title)}</b>`.repeat(8)}</span></span>
    </a>`;

  main.innerHTML = `
    <article class="project project--${esc(p.layout)}" id="top">
      <header class="intro grid">
        <a class="intro__back" href="index.html#${esc(p.category)}">← All work</a>
        <p class="intro__cat">${numberOf(p)} / ${pad(all.length)} · ${esc(cat.title)}</p>
        <h1 class="intro__title" data-split>${esc(p.title)}</h1>
        <p class="intro__sum">${esc(p.summary)}</p>
        <dl class="intro__facts">
          <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
          <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
          <div><dt>Tools</dt><dd>${esc(p.tools)}</dd></div>
        </dl>
      </header>
      <div class="project__hero">${plate(p.hero, p.mat, { eager: true })}</div>
      <div class="gallery">${p.gallery.map((b) => blocks[b.type] ? blocks[b.type](b) : "").join("")}</div>
      <section class="info grid">
        <h2 data-split>About the project</h2>
        <div class="info__text">
          <h3>Context</h3><p>${esc(p.context)}</p>
          <!-- <h3>Creative decisions</h3><p>${esc(p.decisions)}</p> --> 
        </div>
        <ol class="info__process">${p.process.map((s) => `<li><h3>${esc(s.step)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ol>
      </section>
      <nav class="pager" aria-label="More projects">
        ${step(prev, "Previous project")}
        ${step(next, "Next project")}
        <a class="pager__all" href="index.html#work">Back to all work</a>
      </nav>
    </article>`;
})();
