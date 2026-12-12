/* ==========================================================================
   layout.js: builds the shared header + footer on every page, so the
   navigation lives in ONE place (data/site.js) instead of being pasted into
   every HTML file. Also handles scroll state, missing-media fallbacks,
   card hover previews and soft page transitions.
   ========================================================================== */
(function () {
  "use strict";
  const P = window.Portfolio;
  const S = P.SITE;
  const page = document.body.dataset.page || "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header ---------- */
  const header = document.getElementById("site-header");
  if (header) {
    const links = S.nav
      .map((l) => {
        const current = l.page && (l.page === page || (l.page === "work" && page === "project")) ? ' aria-current="page"' : "";
        return `<a href="${P.esc(l.href)}"${current}>${P.esc(l.label)}</a>`;
      })
      .join("");
    header.innerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <header class="nav" id="nav">
        <a href="index.html" class="nav__logo" aria-label="${P.esc(S.name)}, home"><img src="assets/logo.jpg" alt="" width="38" height="38"><span>${P.esc(S.name)}</span></a>
        <nav class="nav__links" aria-label="Main">${links}</nav>
      </header>`;
  }

  /* ---------- footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    const social = (S.social || [])
      .map((s) => `<a href="${P.esc(s.href)}" target="_blank" rel="noopener">${P.esc(s.label)}</a>`)
      .join("");
    footer.innerHTML = `
      <footer class="footer">
        <p>&copy; ${new Date().getFullYear()} ${P.esc(S.name)}</p>
        <p>${P.esc(S.location)}</p>
        <p class="footer__links"><a href="mailto:${P.esc(S.email)}">${P.esc(S.email)}</a>${social}</p>
      </footer>`;
  }

  /* ---------- nav shadow once scrolled ---------- */
  const nav = document.getElementById("nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- missing image/video -> show the placeholder instead ---------- */
  document.addEventListener(
    "error",
    (e) => {
      const t = e.target;
      if (t && (t.tagName === "IMG" || t.tagName === "VIDEO")) {
        const media = t.closest(".media");
        if (media) {
          if (t.tagName === "VIDEO" && t.classList.contains("card__preview")) t.remove();
          else media.classList.add("is-missing");
        }
      }
    },
    true
  );

  /* ---------- hover preview on cards (motion work) ---------- */
  document.addEventListener("mouseover", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    const v = card && card.querySelector(".card__preview");
    if (v && v.paused) {
      v.classList.add("is-playing");
      v.play().catch(() => {});
    }
  });
  document.addEventListener("mouseout", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (!card || card.contains(e.relatedTarget)) return;
    const v = card.querySelector(".card__preview");
    if (v) {
      v.pause();
      v.classList.remove("is-playing");
    }
  });

  /* ---------- soft page transition ---------- */
  document.addEventListener("click", (e) => {
    if (reduceMotion || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin && url.protocol !== "file:") return;
    if (url.protocol === "mailto:" || url.protocol === "tel:") return;
    if (url.pathname === location.pathname && url.hash) return; // same-page anchor
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(() => (location.href = a.href), 220);
  });
  window.addEventListener("pageshow", () => document.body.classList.remove("is-leaving"));

  P.observeReveal();
})();
