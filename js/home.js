/* home.js: fills the "Selected Work" grid and the collections strip. */
(function () {
  "use strict";
  const P = window.Portfolio; 

  /* Featured projects (featured: true), newest first. If none are marked,
     fall back to the six newest so the homepage is never empty. */
  let featured = P.sortProjects(P.published().filter((p) => p.featured && p.status !== "coming-soon"), "order");
  if (!featured.length) featured = P.sortProjects(P.published().filter(p => p.status !== "coming-soon"), "order").slice(0, 6);

  const grid = document.getElementById("featured-grid");
  if (grid) grid.innerHTML = featured.map(P.cardHTML).join("");

  const total = P.published().length;
  const upcoming = document.getElementById("upcoming-grid");
  if (upcoming) upcoming.innerHTML = P.sortProjects(P.published().filter(p => p.status === "coming-soon"), "order").map(P.cardHTML).join("");
  if (upcoming && !upcoming.children.length) document.getElementById("upcoming").hidden = true;
  const all = document.getElementById("all-work-link");
  if (all) all.innerHTML = `View all ${total} project${total === 1 ? "" : "s"} <span aria-hidden="true">&rarr;</span>`;

  const colWrap = document.getElementById("collections-grid");
  const colSection = document.getElementById("collections");
  const collections = P.usedCollections();
  if (colWrap && collections.length) {
    colWrap.innerHTML = collections
      .map(
        (c) => `<a class="collection reveal" href="${P.workUrl({ collection: c.id })}">
          <span class="collection__count">${P.pad(c.count)}</span>
          <h3>${P.esc(c.title)}</h3>
          <p>${P.esc(c.description || "")}</p>
          <span class="collection__cta">${c.count} project${c.count === 1 ? "" : "s"} <span aria-hidden="true">&rarr;</span></span>
        </a>`
      )
      .join("");
  } else if (colSection) {
    colSection.hidden = true;
  }

  P.observeReveal();
})();
