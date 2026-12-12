/* ==========================================================================
   work.js: the archive. Dynamic filtering by discipline / collection / tag,
   plus sorting. The current view lives in the URL (work.html?discipline=motion)
   so filtered views can be linked to and the back button behaves.
   ========================================================================== */
(function () {
  "use strict";
  const P = window.Portfolio;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const els = {
    grid: document.getElementById("work-grid"),
    disciplines: document.getElementById("filter-disciplines"),
    collections: document.getElementById("filter-collections"),
    collectionsWrap: document.getElementById("filter-collections-wrap"),
    sort: document.getElementById("sort"),
    status: document.getElementById("work-status"),
    intro: document.getElementById("work-intro"),
    tag: document.getElementById("active-tag"),
    empty: document.getElementById("work-empty")
  };

  const DEFAULT_INTRO =
    "A growing archive of graphic, motion and experimental work. Filter by discipline, or explore a larger collection.";

  /* ---------- state <-> URL ---------- */
  const state = (function read() {
    const q = new URLSearchParams(location.search);
    return {
      discipline: q.get("discipline") || "all",
      collection: q.get("collection") || "all",
      tag: (q.get("tag") || "").toLowerCase(),
      sort: q.get("sort") || "order"
    };
  })();

  function writeURL() {
    const q = new URLSearchParams();
    if (state.discipline !== "all") q.set("discipline", state.discipline);
    if (state.collection !== "all") q.set("collection", state.collection);
    if (state.tag) q.set("tag", state.tag);
    if (state.sort !== "order") q.set("sort", state.sort);
    const s = q.toString();
    try {
      history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
    } catch (e) {
      /* Some browsers block this on file:// pages. Filtering still works. */
    }
  }

  /* ---------- filter chips ---------- */
  function chipHTML(group, id, label, count, active) {
    return `<button type="button" class="chip" data-group="${group}" data-id="${P.esc(id)}" aria-pressed="${active}">
      ${P.esc(label)}${count != null ? `<span class="chip__count">${count}</span>` : ""}
    </button>`;
  }

  function renderChips() {
    const total = P.published().length;
    els.disciplines.innerHTML =
      chipHTML("discipline", "all", "All", total, state.discipline === "all") +
      P.usedDisciplines()
        .map((d) => chipHTML("discipline", d.id, d.label, d.count, state.discipline === d.id))
        .join("");

    const cols = P.usedCollections();
    if (!cols.length) {
      els.collectionsWrap.hidden = true;
    } else {
      els.collections.innerHTML =
        chipHTML("collection", "all", "All", null, state.collection === "all") +
        cols.map((c) => chipHTML("collection", c.id, c.title, c.count, state.collection === c.id)).join("");
    }

    els.tag.innerHTML = state.tag
      ? `<button type="button" class="chip chip--tag" data-group="tag" data-id="" aria-label="Remove tag filter ${P.esc(state.tag)}">#${P.esc(state.tag)} <span aria-hidden="true">&times;</span></button>`
      : "";
    els.sort.value = state.sort;
  }

  /* ---------- results ---------- */
  function matches(p) {
    if (state.discipline !== "all" && !p.disciplines.includes(state.discipline)) return false;
    if (state.collection !== "all" && !p.collections.includes(state.collection)) return false;
    if (state.tag && !p.tags.map((t) => t.toLowerCase()).includes(state.tag)) return false;
    return true;
  }

  function renderResults() {
    const total = P.published().length;
    const list = P.sortProjects(P.published().filter(matches), state.sort);

    els.grid.innerHTML = list.map(P.cardHTML).join("");
    els.empty.hidden = list.length > 0;
    els.status.textContent =
      list.length === total
        ? `${total} project${total === 1 ? "" : "s"}`
        : `Showing ${list.length} of ${total} projects`;

    const col = P.collectionById(state.collection);
    els.intro.textContent = state.collection !== "all" && col && col.description ? col.description : DEFAULT_INTRO;
    document.title = (col && state.collection !== "all" ? col.title + " | " : "") + `Work | ${P.SITE.name}`;
  }

  function update(animate) {
    renderChips();
    writeURL();
    if (animate && !reduceMotion) {
      els.grid.classList.add("is-updating");
      setTimeout(() => {
        renderResults();
        els.grid.classList.remove("is-updating");
      }, 160);
    } else {
      renderResults();
    }
  }

  /* ---------- events ---------- */
  document.querySelector(".filters").addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip");
    if (!btn) return;
    const { group, id } = btn.dataset;
    if (group === "tag") state.tag = "";
    else state[group] = id;
    update(true);
  });
  els.sort.addEventListener("change", () => {
    state.sort = els.sort.value;
    update(true);
  });
  document.getElementById("reset-filters").addEventListener("click", () => {
    state.discipline = "all";
    state.collection = "all";
    state.tag = "";
    update(true);
  });

  update(false);
})();
