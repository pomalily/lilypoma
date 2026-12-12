/* ==========================================================================
   project.js: the reusable project-page template.
   project.html?slug=luma-air  ->  finds that entry in data/projects.js and
   builds the page from its `blocks`. Each block type has one small renderer
   below; to invent a new kind of block, add one to the `renderers` object.
   ========================================================================== */
(function () {
  "use strict";
  const P = window.Portfolio;
  const esc = P.esc;
  const root = document.getElementById("project-root");

  const slug = new URLSearchParams(location.search).get("slug");
  const project = slug && P.bySlug(slug);

  if (!project) {
    document.title = `Project not found | ${P.SITE.name}`;
    root.innerHTML = `<section class="section"><div class="container notfound">
      <p class="eyebrow">404</p>
      <h1 class="page-title">That project doesn't exist.</h1>
      <p><a class="btn" href="work.html">Back to all work</a></p>
    </div></section>`;
    return;
  }

  /* ---------- helpers for blocks ---------- */
  const safeRatio = (r) => (/^[\d.\s/:]+$/.test(r || "") ? String(r).replace(":", "/") : "");

  function figureHTML(img, extraClass) {
    const src = img.src || "";
    const ratio = safeRatio(img.ratio);
    const style = ratio ? ` style="--ratio:${esc(ratio)}"` : "";
    return `<figure class="figure ${extraClass || ""}">
      <div class="media media--block${src ? " has-img" : ""}"${style}>
        ${src ? `<img src="${esc(src)}" alt="${esc(img.alt || "")}" loading="lazy" decoding="async" data-lightbox tabindex="0" role="button" aria-label="Enlarge image: ${esc(img.alt || "Project artwork")}" data-caption="${esc(img.caption || "")}">` : ""}
        ${P.placeholderHTML(img.alt || "Image coming soon")}
      </div>
      ${img.caption ? `<figcaption>${esc(img.caption)}</figcaption>` : ""}
    </figure>`;
  }

  function toEmbed(url) {
    if (!url) return "";
    let m = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
    m = String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return `https://player.vimeo.com/video/${m[1]}`;
    return "";
  }

  function videoHTML(b) {
    const ratio = safeRatio(b.ratio);
    const style = ratio ? ` style="--ratio:${esc(ratio)}"` : "";
    const embed = toEmbed(b.embed || b.src);
    let inner;
    if (embed) {
      inner = `<iframe src="${esc(embed)}" title="${esc(b.caption || project.title)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else if (b.src) {
      const attrs = b.autoplay
        ? "autoplay muted loop playsinline"
        : `controls playsinline preload="metadata"${b.poster ? ` poster="${esc(b.poster)}"` : ""}`;
      inner = `<video src="${esc(b.src)}" ${attrs}></video>`;
    } else {
      inner = "";
    }
    return `<figure class="figure">
      <div class="media media--block media--video${inner ? " has-img" : ""}"${style}>
        ${inner}
        ${P.placeholderHTML("Video coming soon")}
      </div>
      ${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}
    </figure>`;
  }

  const paragraphs = (body) => P.toArray(body).map((t) => `<p>${esc(t)}</p>`).join("");

  /* Wrap a block in the standard section shell. size: full | wide | narrow */
  function shell(type, size, inner, split) {
    const container = size === "full" ? inner : `<div class="container">${inner}</div>`;
    return `<section class="block block--${type} block--${size}${split ? " block--split" : ""} reveal">${container}</section>`;
  }

  /* ---------- one renderer per block type ---------- */
  const renderers = {
    text(b) {
      const label = b.heading ? `<h2 class="block__label">${esc(b.heading)}</h2>` : "<span></span>";
      return shell("text", "wide", `<div class="block__inner">${label}<div class="block__text">${paragraphs(b.body)}</div></div>`, true);
    },
    image(b) {
      return shell("image", b.size || "wide", figureHTML(b));
    },
    pair(b) {
      return shell("pair", "wide", `<div class="block__cols block__cols--2">${P.toArray(b.images).map((i) => figureHTML(i)).join("")}</div>`);
    },
    grid(b) {
      const cols = Math.min(Math.max(parseInt(b.columns, 10) || 3, 1), 4);
      const head = b.heading ? `<h2 class="block__label block__label--solo">${esc(b.heading)}</h2>` : "";
      return shell("grid", "wide", `${head}<div class="block__cols block__cols--${cols}">${P.toArray(b.images).map((i) => figureHTML(i)).join("")}</div>`);
    },
    video(b) {
      return shell("video", b.size || "wide", videoHTML(b));
    },
    document(b) {
      return shell("document", "wide", `<a class="btn" href="${esc(b.src)}" target="_blank" rel="noopener">${esc(b.label || "View document")} <span aria-hidden="true">↗</span></a>`);
    },
    palette(b) {
      const swatches = P.toArray(b.colors)
        .filter((c) => /^#[0-9a-f]{3,8}$/i.test(c.hex || ""))
        .map((c) => `<li class="swatch"><span class="swatch__chip" style="--c:${esc(c.hex)}"></span><span class="swatch__name">${esc(c.name || "")}</span><span class="swatch__hex">${esc(String(c.hex).toUpperCase())}</span></li>`)
        .join("");
      const label = b.heading ? `<h2 class="block__label">${esc(b.heading)}</h2>` : "<span></span>";
      return shell("palette", "wide", `<div class="block__inner">${label}<ul class="palette">${swatches}</ul></div>`, true);
    }
  };
  renderers.gallery = renderers.grid; // friendly alias

  function blockHTML(b) {
    const fn = renderers[b.type];
    if (!fn) {
      console.warn(`[projects.js] "${project.title}" has an unknown block type "${b.type}".`);
      return "";
    }
    return fn(b);
  }

  /* ---------- page header ---------- */
  const total = P.published().length;
  const metaRows = [
    project.status === "coming-soon" ? ["Status", "Coming soon"] : null,
    project.date ? ["Year", project.date.slice(0, 4)] : null,
    project.role ? ["Role", esc(project.role)] : null,
    project.tools ? ["Tools", esc(project.tools)] : null,
    project.disciplines.length
      ? ["Discipline", project.disciplines.map((d) => `<a href="${P.workUrl({ discipline: d })}">${esc(P.disciplineLabel(d))}</a>`).join(", ")]
      : null,
    project.collections.length
      ? ["Collection", project.collections.map((c) => `<a href="${P.workUrl({ collection: c })}">${esc((P.collectionById(c) || { title: c }).title)}</a>`).join(", ")]
      : null
  ].filter(Boolean);

  const tags = project.tags
    .map((t) => `<a class="tag" href="${P.workUrl({ tag: t.toLowerCase() })}">#${esc(t)}</a>`)
    .join("");

  const cover = project.cover
    ? figureHTML({ src: project.cover, alt: `${project.title} cover` }, "figure--cover")
    : "";

  const rel = P.related(project, 3);
  const { prev, next } = P.neighbors(project);

  const html = `
    <header class="project-head">
      <div class="container">
        <a class="back" href="work.html"><span aria-hidden="true">&larr;</span> All work</a>
        <p class="eyebrow">No. ${project.numLabel} <span class="eyebrow__of">/ ${P.pad(total)}</span></p>
        <h1 class="project-title">${esc(project.title)}</h1>
        ${project.summary ? `<p class="project-summary">${esc(project.summary)}</p>` : ""}
        ${metaRows.length ? `<dl class="meta">${metaRows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
      </div>
    </header>

    ${cover ? `<section class="block block--cover"><div class="container">${cover}</div></section>` : ""}

    ${project.status === "coming-soon" ? `<section class="block"><div class="container"><div class="upcoming-panel"><p class="eyebrow">In the works</p><h2>Coming soon.</h2><p>Project imagery and details will be added here.</p></div></div></section>` : project.blocks.map(blockHTML).join("")}

    ${tags ? `<section class="block"><div class="container"><div class="tags">${tags}</div></div></section>` : ""}

    <nav class="pager" aria-label="Project navigation">
      <div class="container pager__inner">
        <a href="${P.projectUrl(prev.slug)}" class="pager__link"><span class="pager__dir">&larr; Previous</span><span class="pager__title">${esc(prev.title)}</span></a>
        <a href="${P.projectUrl(next.slug)}" class="pager__link pager__link--next"><span class="pager__dir">Next &rarr;</span><span class="pager__title">${esc(next.title)}</span></a>
      </div>
    </nav>

    ${rel.length ? `<section class="section related">
      <div class="container">
        <div class="section__head"><p class="eyebrow">Related work</p><h2>Keep exploring</h2></div>
        <div class="grid grid--related">${rel.map(P.cardHTML).join("")}</div>
      </div>
    </section>` : ""}
  `;

  root.innerHTML = html;

  /* Page title + description for tabs/sharing */
  document.title = `${project.title} | ${P.SITE.name}`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && project.summary) desc.setAttribute("content", project.summary.slice(0, 180));

  /* ---------- lightbox (click any image to enlarge) ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Image viewer");
  lb.innerHTML = `<button type="button" class="lightbox__close" aria-label="Close">&times;</button><figure><img alt=""><figcaption></figcaption></figure>`;
  document.body.appendChild(lb);
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("figcaption");
  let lastFocus = null;

  function closeLB() {
    lb.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  root.addEventListener("click", (e) => {
    const img = e.target.closest("img[data-lightbox]");
    if (!img || img.closest(".media.is-missing")) return;
    lastFocus = document.activeElement;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.dataset.caption || "";
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    lb.querySelector(".lightbox__close").focus();
  });
  lb.addEventListener("click", closeLB);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lb.hidden) closeLB();
    if (lb.hidden && (e.key === "Enter" || e.key === " ") && e.target.matches("img[data-lightbox]")) { e.preventDefault(); e.target.click(); }
    if (!lb.hidden && e.key === "Tab") { e.preventDefault(); lb.querySelector(".lightbox__close").focus(); }
  });

  P.observeReveal(root);
})();
