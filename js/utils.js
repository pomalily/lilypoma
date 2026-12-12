/* ==========================================================================
   utils.js: shared helpers used by every page.
   Everything is exposed on window.Portfolio so the page scripts stay short.
   You normally never need to edit this file.
   ========================================================================== */
(function () {
  "use strict";

  const SITE = window.SITE || { disciplines: [], collections: [] };
  const ALL = (window.PROJECTS || []).filter((p) => !p.draft);

  /* ---------- tiny helpers ---------- */
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  const pad = (n) => String(n).padStart(2, "0");
  const toArray = (v) => (Array.isArray(v) ? v : v ? [v] : []);

  /* ---------- normalise + number projects ----------
     Numbering is chronological: oldest = 01, newest = highest.
     Adding a project never renumbers older ones. */
  ALL.forEach((p) => {
    p.disciplines = toArray(p.disciplines);
    p.collections = toArray(p.collections);
    p.tags = toArray(p.tags);
    p.blocks = toArray(p.blocks);
  });

  const chrono = [...ALL].sort(
    (a, b) =>
      (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) ||
      String(a.date || "").localeCompare(String(b.date || "")) ||
      String(a.title).localeCompare(String(b.title))
  );
  chrono.forEach((p, i) => {
    p.number = i + 1;
    p.numLabel = pad(i + 1);
  });

  /* ---------- friendly warnings for typos in projects.js ---------- */
  (function validate() {
    const slugs = new Set();
    const dIds = new Set(SITE.disciplines.map((d) => d.id));
    const cIds = new Set(SITE.collections.map((c) => c.id));
    ALL.forEach((p) => {
      const who = `[projects.js] "${p.title || p.slug}"`;
      if (!p.slug) console.warn(`${who} has no slug.`);
      if (slugs.has(p.slug)) console.warn(`${who} reuses the slug "${p.slug}". Slugs must be unique.`);
      slugs.add(p.slug);
      if (p.order == null && !p.date) console.warn(`${who} has no order or date.`);
      p.disciplines.forEach((d) => !dIds.has(d) && console.warn(`${who} uses unknown discipline "${d}". Add it to data/site.js.`));
      p.collections.forEach((c) => !cIds.has(c) && console.warn(`${who} uses unknown collection "${c}". Add it to data/site.js.`));
    });
  })();

  /* ---------- lookups ---------- */
  const published = () => [...ALL];
  const bySlug = (slug) => ALL.find((p) => p.slug === slug || (p.aliases || []).includes(slug));
  const disciplineLabel = (id) => (SITE.disciplines.find((d) => d.id === id) || { label: id }).label;
  const collectionById = (id) => SITE.collections.find((c) => c.id === id);

  function usedDisciplines() {
    return SITE.disciplines
      .map((d) => ({ ...d, count: ALL.filter((p) => p.disciplines.includes(d.id)).length }))
      .filter((d) => d.count > 0);
  }
  function usedCollections() {
    return SITE.collections
      .map((c) => ({ ...c, count: ALL.filter((p) => p.collections.includes(c.id)).length }))
      .filter((c) => c.count > 0);
  }

  function sortProjects(list, mode) {
    const l = [...list];
    if (mode === "order") return l.sort((a, b) => a.number - b.number);
    if (mode === "az") return l.sort((a, b) => String(a.title).localeCompare(String(b.title)));
    return l.sort((a, b) => b.number - a.number); // reverse archive order
  }

  /* Related work: shared collections count most, then disciplines, then tags.
     If fewer than `max` match, pad with the newest other projects. */
  function related(project, max = 3) {
    const score = (p) =>
      3 * p.collections.filter((c) => project.collections.includes(c)).length +
      2 * p.disciplines.filter((d) => project.disciplines.includes(d)).length +
      p.tags.filter((t) => project.tags.includes(t)).length;
    const others = ALL.filter((p) => p.slug !== project.slug && (project.status === "coming-soon" || p.status !== "coming-soon"));
    const scored = others.filter((p) => score(p) > 0).sort((a, b) => score(b) - score(a) || b.number - a.number);
    const rest = sortProjects(others.filter((p) => score(p) === 0), "newest");
    return [...scored, ...rest].slice(0, max);
  }

  function neighbors(project) {
    const i = chrono.findIndex((p) => p.slug === project.slug);
    return {
      prev: chrono[(i - 1 + chrono.length) % chrono.length],
      next: chrono[(i + 1) % chrono.length]
    };
  }

  /* ---------- URLs ---------- */
  const projectUrl = (slug) => `project.html?slug=${encodeURIComponent(slug)}`;
  function workUrl(filters = {}) {
    const q = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && q.set(k, v));
    const s = q.toString();
    return "work.html" + (s ? "?" + s : "");
  }

  /* ---------- markup builders ---------- */
  function placeholderHTML(label, initial) {
    return `<div class="media__placeholder" aria-hidden="true">
      ${initial ? `<span class="media__initial">${esc(initial)}</span>` : ""}
      <span>${esc(label || "Image coming soon")}</span>
    </div>`;
  }

  /* A card for the archive + homepage. */
  function cardHTML(p) {
    const meta = p.disciplines.map(disciplineLabel).join(" · ");
    const upcoming = p.status === "coming-soon";
    const img = p.cover
      ? `<img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async">`
      : "";
    const preview = p.preview
      ? `<video class="card__preview" src="${esc(p.preview)}" muted loop playsinline preload="none" tabindex="-1"></video>`
      : "";
    return `<a class="card${upcoming ? " card--upcoming" : ""}" href="${projectUrl(p.slug)}" data-slug="${esc(p.slug)}" aria-label="${esc(p.title)}, project ${p.numLabel}${upcoming ? ", coming soon" : ""}">
      <div class="media card__media${p.cover ? " has-img" : ""}">
        ${img}${preview}
        ${placeholderHTML(upcoming ? "Coming soon" : "Image coming soon", upcoming ? p.numLabel : (p.title || "?").charAt(0))}
      </div>
      <div class="card__body">
        <span class="card__num">No. ${p.numLabel}</span>
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__meta">${esc(meta)}${upcoming ? " · Coming soon" : ""}</p>
      </div>
    </a>`;
  }

  /* ---------- scroll reveal (also used after dynamic renders) ---------- */
  let observer = null;
  function observeReveal(root) {
    const els = (root || document).querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.12 }
      );
    }
    els.forEach((el) => observer.observe(el));
  }

  window.Portfolio = {
    SITE, esc, pad, toArray,
    published, bySlug, chrono,
    disciplineLabel, collectionById, usedDisciplines, usedCollections,
    sortProjects, related, neighbors,
    projectUrl, workUrl,
    placeholderHTML, cardHTML, observeReveal
  };
})();
