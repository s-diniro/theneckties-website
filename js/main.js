/* =========================================================
   The Neckties – site behaviour
   ========================================================= */

/* ---------- Booking email (obfuscated) ----------
   The address is stored encoded and is only assembled when a
   visitor clicks "Email the band", so it never appears in the
   page source or on screen as plain text.

   To set or change it, open your browser's console (any page)
   and run:
       btoa("name@example.com").split("").reverse().join("")
   then paste the result between the quotes below.             */
const EMAIL_CODE = "=02bj5CbpFWbnBke0F2am9GZuFmQ";

(function () {
  "use strict";

  /* ----- Footer year ----- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- Mobile nav toggle ----- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  function setNav(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

  /* ----- Highlight current section in nav ----- */
  const links = [...nav.querySelectorAll("a")];
  const sectionFor = { home: "home", about: "home", shows: "shows", gallery: "gallery", contact: "contact" };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = sectionFor[en.target.id];
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(sectionFor).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ----- Upcoming shows ----- */
  const list = document.getElementById("show-list");
  const empty = document.getElementById("shows-empty");
  const shows = (typeof SHOWS !== "undefined" ? SHOWS : [])
    .map((s) => {
      const [y, m, d] = String(s.date || "").split("-").map(Number);
      return { ...s, when: new Date(y, (m || 1) - 1, d || 1) };
    })
    .filter((s) => {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      return !isNaN(s.when) && s.when >= today;
    })
    .sort((a, b) => a.when - b.when);

  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  if (!shows.length) {
    empty.hidden = false;
  } else {
    list.innerHTML = shows.map((s) => {
      const mon = s.when.toLocaleDateString("en-CA", { month: "short" });
      const wd = s.when.toLocaleDateString("en-CA", { weekday: "short" });
      const meta = [s.time, s.city].filter(Boolean).map(esc).join(" &middot; ");
      const addr = s.address
        ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}" target="_blank" rel="noopener">${esc(s.address)}</a>`
        : "";
      return `
        <li class="show">
          <div class="show-date" aria-label="${esc(s.when.toDateString())}">
            <span class="m">${esc(mon)}</span><span class="d">${s.when.getDate()}</span><span class="w">${esc(wd)}</span>
          </div>
          <div>
            <p class="show-venue">${esc(s.venue)}</p>
            ${meta ? `<p class="show-meta">${meta}</p>` : ""}
            ${addr ? `<p class="show-meta">${addr}</p>` : ""}
            ${s.note ? `<p class="show-note">${esc(s.note)}</p>` : ""}
          </div>
          ${s.link ? `<a class="btn btn-ghost" href="${esc(s.link)}" target="_blank" rel="noopener">Details</a>` : ""}
        </li>`;
    }).join("");
  }

  /* ----- Email button ----- */
  const fallback = document.getElementById("email-fallback");
  document.querySelectorAll(".js-email").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      let addr = "";
      try { addr = atob(EMAIL_CODE.split("").reverse().join("")); } catch (_) { /* not set */ }
      if (!addr || addr.indexOf("@") < 1) {
        fallback.textContent = "Email isn't set up yet. Please message us on Facebook for now.";
        fallback.hidden = false;
        return;
      }
      const subject = btn.dataset.subject ? "?subject=" + encodeURIComponent(btn.dataset.subject) : "";
      window.location.href = "mai" + "lto:" + addr + subject;
      fallback.textContent = "If your email app didn't open, please message us on Facebook instead.";
      fallback.hidden = false;
    });
  });

  /* ----- Gallery lightbox ----- */
  const dlg = document.getElementById("lightbox");
  const items = [...document.querySelectorAll(".gallery-grid a")];
  if (dlg && typeof dlg.showModal === "function" && items.length) {
    const img = dlg.querySelector(".lb-img");
    const cap = dlg.querySelector(".lb-caption");
    let i = 0;
    const show = (n) => {
      i = (n + items.length) % items.length;
      const thumb = items[i].querySelector("img");
      img.src = items[i].getAttribute("href");
      img.alt = thumb.alt;
      cap.textContent = `${thumb.alt}  (${i + 1} / ${items.length})`;
    };
    items.forEach((a, n) => a.addEventListener("click", (e) => {
      e.preventDefault(); show(n); dlg.showModal(); document.body.style.overflow = "hidden";
    }));
    dlg.addEventListener("close", () => { document.body.style.overflow = ""; img.src = ""; });
    dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
    dlg.querySelector(".lb-prev").addEventListener("click", () => show(i - 1));
    dlg.querySelector(".lb-next").addEventListener("click", () => show(i + 1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
    // Swipe on phones
    let x0 = null;
    dlg.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    });
  }
})();
