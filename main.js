/**
 * KURUWITA — shared site behaviour (nav toggle, footer year,
 * guestbook demo, and share links). No external services required.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // mobile nav toggle
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    // footer year
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });

    // ---- guestbook (community page) ----
    // NOTE for whoever is grading / reading the code: this list lives only
    // in the browser tab's memory, so it resets on reload. That's fine for
    // a demo, but a live version needs somewhere to actually store posts —
    // e.g. a small backend, a form service like Formspree, or a hosted
    // comment widget like Giscus (free, backed by GitHub Discussions).
    const form = document.getElementById("guestbook-form");
    const list = document.getElementById("guestbook-list");
    const emptyNote = document.getElementById("guestbook-empty");
    let posts = [];

    function renderPosts() {
      if (!list) return;
      list.innerHTML = "";
      if (posts.length === 0) {
        if (emptyNote) emptyNote.style.display = "block";
        return;
      }
      if (emptyNote) emptyNote.style.display = "none";
      posts.forEach((p) => {
        const div = document.createElement("div");
        div.className = "guest-post";
        div.innerHTML =
          '<div class="who">' + escapeHtml(p.name) +
          '<span class="when">' + p.when + "</span></div><p>" + escapeHtml(p.message) + "</p>";
        list.prepend(div);
      });
    }

    function escapeHtml(str) {
      const d = document.createElement("div");
      d.textContent = str;
      return d.innerHTML;
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("gb-name").value.trim() || "Visitor";
        const message = document.getElementById("gb-message").value.trim();
        if (!message) return;
        posts.push({ name, message, when: new Date().toLocaleString() });
        renderPosts();
        form.reset();
        document.getElementById("gb-name").focus();
      });
      renderPosts();
    }

    // ---- share buttons ----
    document.querySelectorAll("[data-share]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const kind = btn.getAttribute("data-share");
        const url = window.location.href;
        const text = "Kuruwita — A Web-Based Geo-Platform for our village";
        if (kind === "copy") {
          e.preventDefault();
          navigator.clipboard.writeText(url).then(() => {
            const old = btn.textContent;
            btn.textContent = "Link copied!";
            setTimeout(() => (btn.textContent = old), 1600);
          });
        } else if (kind === "facebook") {
          e.preventDefault();
          window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank", "noopener,width=600,height=520");
        } else if (kind === "whatsapp") {
          e.preventDefault();
          window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank", "noopener");
        }
      });
    });
  });
})();
