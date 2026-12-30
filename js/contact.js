/* =====================================================================
   CONTACT FORM: emails each message through formsubmit.co, without
   leaving the page. The address (or key) is set in js/content.js.
   ===================================================================== */
(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const C = window.SITE.contact;
  const status = form.querySelector(".form__status");
  const button = form.querySelector(".form__send");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // the browser has already checked the required fields
    if (location.protocol === "file:") {
      status.textContent = "The form can’t send from a file on your computer. Open the site with Live Server or publish it first.";
      return;
    }
    const data = new FormData(form);
    const body = Object.fromEntries(data);
    body.Services = data.getAll("Services").join(", ") || "None selected";
    body._subject = C.formSubject;
    body._template = "table";

    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${C.formKey || C.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body)
      });
      const reply = await res.json();
      if (!res.ok || String(reply.success) === "false") throw new Error(reply.message);
      form.reset();
      status.textContent = "Thank you! Your message has been sent.";
    } catch (err) {
      console.info("Contact form:", err.message);
      status.textContent = `Sorry, your message didn’t send. Please email ${C.email || "me"} instead.`;
    } finally {
      button.disabled = false;
    }
  });
})();
