/* =====================================================================
   SHARED RENDERING: header, footer, image plates and small helpers.
   Runs before home.js / project.js.
   ===================================================================== */
window.UI = (() => {
  const S = window.SITE;

  /* Escape text from the data files before placing it in HTML */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const pad = (n) => String(n).padStart(2, "0");
  const numberOf = (p) => pad(window.PROJECTS.indexOf(p) + 1);
  const urlOf = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

  /* ---- IMAGE PLATE ------------------------------------------------
     Coloured mat > window > media (scroll parallax) > art (your file).
     To replace a placeholder, set "src" in the data. No HTML edits. */
  function plate(image, mat, { eager = false, extra = "" } = {}) {
    const { src, label, ratio = "4/3", fit } = image;
    let art = "";
    if (src && /\.(mp4|webm|mov)$/i.test(src)) {
      art = `<video src="${esc(src)}" muted loop playsinline data-autoplay aria-label="${esc(label)}"></video>`;
    } else if (src) {
      art = `<img src="${esc(src)}" alt="${esc(label)}" ${eager ? "" : 'loading="lazy"'} decoding="async">`;
    }
    return `<figure class="plate ${src ? "has-media" : "is-empty"} ${fit === "contain" ? "is-contain" : ""} ${extra}" style="--mat:${esc(mat)};--ratio:${esc(ratio)}">
      <div class="plate__window"><div class="plate__media"><div class="plate__art">${art}</div></div></div>
      <figcaption class="plate__label"><span>${esc(label)}</span><span>${esc(ratio.replace("/", ":"))}</span></figcaption>
    </figure>`;
  }

  function header() {
    const home = document.body.dataset.page === "home" ? "" : "index.html";
    const links = [["Work", "work"], ["About", "about"], ["Contact", "contact"]]
      .map(([t, id]) => `<li><a class="roll" href="${home}#${id}"><span data-text="${t}">${t}</span></a></li>`).join("");
    document.getElementById("header").innerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <div class="bar grid">
        <a class="bar__name" href="index.html">${esc(S.name)}</a>
        <p class="bar__role">${esc(S.role)}</p>
        <nav aria-label="Main"><ul class="bar__links">${links}</ul></nav>
        <button class="bar__toggle" aria-expanded="false" aria-controls="menu">Menu</button>
      </div>
      <div class="menu" id="menu" hidden>
        <ul>${links}</ul>
        <a class="menu__mail" href="mailto:${esc(S.contact.email)}">${esc(S.contact.email)}</a>
      </div>`;
  }

  function footer() {
    document.getElementById("footer").innerHTML = `
      <div class="foot grid">
        <p>© ${new Date().getFullYear()} ${esc(S.name)}</p>
        <p>${esc(S.location)}</p>
        <a href="#top" class="foot__top">Back to top ↑</a>
      </div>`;
  }

  return { esc, pad, plate, numberOf, urlOf, header, footer };
})();
