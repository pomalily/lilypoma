/* =====================================================================
   MOTION: Lenis smooth scroll + GSAP. Loaded last, after pages render.
   Content is visible by default. Animations only ever animate *from*
   a hidden state, so nothing disappears if a script fails.

   Effects adapted in vanilla JS from ideas in React Bits:
   SplitText (line reveals), ScrollReveal (word-by-word about text),
   VariableProximity (headline weight), ScrollVelocity (marquee),
   Magnet (email link), StaggeredMenu (mobile menu), cursor label.
   ===================================================================== */
(() => {
  /* ---- Tuning ---- */
  const SETTINGS = { lerp: 0.1, revealY: 48, duration: 1, ease: "power3.out", marqueeSpeed: 50 };

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const reduce = reduceQuery.matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger && window.SplitText);
  let lenis = null;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ---- Lenis, driven by GSAP's ticker so there is only one loop ---- */
  if (window.Lenis && hasGSAP && !reduce) {
    lenis = new Lenis({ lerp: SETTINGS.lerp, autoRaf: false, allowNestedScroll: true }); // lets the message box scroll
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const scrollToId = (hash, immediate = false) => {
    const el = hash === "#top" ? document.body : document.getElementById(hash.slice(1));
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { immediate, force: true });
    else el.scrollIntoView();
  };

  /* ---- Mobile menu ---- */
  const toggle = $(".bar__toggle"), menu = $("#menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Close" : "Menu";
    menu.hidden = !open;
    root.classList.toggle("menu-open", open);
    $("#main").inert = open;
    $("#footer").inert = open;
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open && hasGSAP && !reduce) {
      gsap.from(menu, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "power4.inOut" });
      gsap.from($$("li, .menu__mail", menu), { y: 40, opacity: 0, stagger: 0.06, delay: 0.25, ease: SETTINGS.ease });
    }
  };
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); } });
  matchMedia("(min-width: 701px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) setMenu(false); });

  /* ---- Links: smooth anchors and a simple page transition ---- */
  const curtain = document.createElement("div");
  curtain.className = "curtain";
  curtain.setAttribute("aria-hidden", "true");
  document.body.append(curtain);

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
    const href = a.getAttribute("href");
    if (href === "#") { e.preventDefault(); return; }         // placeholder links
    if (href === "#main") return;                             // skip link
    if (href.startsWith("#")) {
      e.preventDefault();
      if (!menu.hidden) setMenu(false);
      scrollToId(href);
      history.pushState(null, "", href);
      return;
    }
    if (/^[a-z]+:/i.test(href) || reduce || !hasGSAP) return; // mail, external, reduced motion
    e.preventDefault();
    curtain.style.background = a.style.getPropertyValue("--mat") || "";
    gsap.fromTo(curtain, { yPercent: 100, visibility: "visible" },
      { yPercent: 0, duration: 0.55, ease: "power4.inOut", onComplete: () => { location.href = a.href; } });
  });
  /* Clear the curtain when the browser restores a page with Back */
  addEventListener("pageshow", (e) => { if (e.persisted && hasGSAP) gsap.set(curtain, { visibility: "hidden" }); });

  /* ---- Videos play only while on screen ---- */
  if (!reduce) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) =>
      en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause()));
    $$("video[data-autoplay]").forEach((v) => io.observe(v));
  } else {
    $$("video[data-autoplay]").forEach((v) => (v.controls = true));
  }

  /* Arriving on index.html#about: jump there once content exists */
  const jumpToHash = () => { if (location.hash.length > 1) scrollToId(location.hash, true); };

  if (!hasGSAP || reduce) { jumpToHash(); return; }

  /* ---- Everything below is skipped for reduced motion ---- */
  document.fonts.ready.then(() => {
    /* Headings rise line by line out of a mask */
    $$("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, {
          yPercent: 110, duration: SETTINGS.duration, ease: "power4.out", stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 90%", once: true }
        })
      });
    });

    /* Hero headline and first plates */
    if ($(".hero")) {
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(".hero__line", { yPercent: 40, opacity: 0, duration: 1.1, stagger: 0.12 })
        .from(".hero__meta > *", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.7")
        .from(".hero__plates .plate", { clipPath: "inset(100% 0 0 0)", duration: 1.2, stagger: 0.1 }, "-=0.8");
    }
    if ($(".project__hero")) gsap.from(".project__hero .plate", { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "power4.inOut" });

    /* Cards, gallery plates and text blocks fade up as they enter */
    const reveals = $$(".card, .gallery .g > *, .info__text, .info__process li, .rows li, .contact__links li");
    gsap.set(reveals, { opacity: 0, y: SETTINGS.revealY });
    ScrollTrigger.batch(reveals, {
      start: "top 92%", once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: SETTINGS.duration, ease: SETTINGS.ease, stagger: 0.08, overwrite: true })
    });

    /* Gentle parallax inside the plate windows (own element, so it never fights hover) */
    $$(".hero__plates .plate, .project__hero .plate, .g-full .plate").forEach((pl) => {
      if (pl.classList.contains("is-contain")) return;
      gsap.fromTo($(".plate__media", pl), { yPercent: -5, scale: 1.12 }, {
        yPercent: 5, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: pl, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    /* About statement: words darken as you read */
    $$("[data-words]").forEach((el) => {
      const split = SplitText.create(el, { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.14 }, {
        opacity: 1, stagger: 0.05, ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 50%", scrub: true }
      });
    });

    /* Video reel progress line follows scroll */
    $$(".g-reel").forEach((el) => gsap.fromTo($("i", el), { scaleX: 0 }, {
      scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 30%", scrub: true }
    }));

    /* Marquee drifts, speeds up and changes direction with scrolling */
    const track = $(".marquee__track");
    if (track) {
      let x = 0, dir = 1;
      gsap.ticker.add((t, delta) => {
        const half = track.scrollWidth / 2;
        const v = lenis ? lenis.velocity : 0;
        if (v) dir = Math.sign(v);
        x -= dir * (SETTINGS.marqueeSpeed + Math.min(Math.abs(v) * 14, 500)) * (delta / 1000);
        x = gsap.utils.wrap(-half, 0, x);
        track.style.transform = `translate3d(${x}px,0,0)`;
      });
    }

    ScrollTrigger.refresh();
    requestAnimationFrame(jumpToHash);
  });

  /* ---- Pointer-only extras ---- */
  if (!fine) return;

  /* Headline letters lose weight near the pointer. Lighter is narrower,
     so lines never grow past the page. */
  $$("[data-proximity]").forEach((el) => {
    document.fonts.ready.then(() => {
      const targets = $$(".hero__line", el);
      const split = SplitText.create(targets.length ? targets : el, { type: "words,chars", aria: "none" });
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      split.chars.forEach((c) => c.setAttribute("aria-hidden", "true"));
      let frame = 0;
      const paint = (px, py) => split.chars.forEach((c) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / 220);
        c.style.fontWeight = Math.round(750 - 500 * k);
      });
      el.addEventListener("pointermove", (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => paint(e.clientX, e.clientY));
      });
      el.addEventListener("pointerleave", () => split.chars.forEach((c) => (c.style.fontWeight = "")));
    });
  });

  /* Magnetic links */
  $$("[data-magnet]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.12);
      y((e.clientY - r.top - r.height / 2) * 0.25);
    });
    el.addEventListener("pointerleave", () => { x(0); y(0); });
  });

  /* "View" label that follows the pointer over project cards */
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);
  const cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
  const cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
  addEventListener("pointermove", (e) => {
    cx(e.clientX); cy(e.clientY);
    const hit = e.target.closest("[data-cursor]");
    cursor.classList.toggle("is-on", !!hit);
    if (hit) cursor.textContent = hit.dataset.cursor;
  }, { passive: true });
})();
