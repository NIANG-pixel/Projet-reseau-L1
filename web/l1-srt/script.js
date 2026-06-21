/* =========================================================================
   L1-SRT Network Infrastructure Project — script.js
   Vanilla JavaScript only. No dependencies, no frameworks.
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONFIG — edit this single constant once your GitHub repository is live.
   Every element with [data-github-link] will automatically receive this URL.
   ------------------------------------------------------------------------- */
const GITHUB_REPO_URL = "https://github.com/Niang-pixels/l1-srt-network-infrastructure";

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    injectGithubLinks();
    setupNavbarScroll();
    setupMobileNav();
    setupRevealAnimations();
    setupTocHighlight();
    setupGallery();
    setupFooterYear();
  }

  /* ---------------------------------------------------------------------
     1. Inject the GitHub repository URL everywhere it's referenced
     --------------------------------------------------------------------- */
  function injectGithubLinks() {
    document.querySelectorAll("[data-github-link]").forEach(function (el) {
      el.setAttribute("href", GITHUB_REPO_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }

  /* ---------------------------------------------------------------------
     2. Navbar gains a border/shadow once the page is scrolled
     --------------------------------------------------------------------- */
  function setupNavbarScroll() {
    const nav = document.querySelector(".navbar");
    if (!nav) return;
    const toggle = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
  }

  /* ---------------------------------------------------------------------
     3. Mobile navigation toggle
     --------------------------------------------------------------------- */
  function setupMobileNav() {
    const btn = document.querySelector(".nav-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const isOpen = document.body.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      });
    });
  }

  /* ---------------------------------------------------------------------
     4. Scroll-triggered reveal animation (IntersectionObserver)
     --------------------------------------------------------------------- */
  function setupRevealAnimations() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach(function (el, i) {
      el.style.setProperty("--i", i % 8);
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     5. Highlight the active anchor in the project.html sticky table of contents
     --------------------------------------------------------------------- */
  function setupTocHighlight() {
    const tocLinks = document.querySelectorAll(".toc-list a");
    if (!tocLinks.length) return;

    const sections = Array.from(tocLinks)
      .map(function (link) {
        const id = link.getAttribute("href").replace("#", "");
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const id = entry.target.id;
          const link = document.querySelector('.toc-list a[href="#' + id + '"]');
          if (!link) return;
          if (entry.isIntersecting) {
            tocLinks.forEach(function (l) { l.classList.remove("active"); });
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------------------------------------------------------------------
     6. Lightweight lightbox for the captures gallery (project.html)
     --------------------------------------------------------------------- */
  function setupGallery() {
    const items = document.querySelectorAll("[data-lightbox]");
    const lightbox = document.querySelector(".lightbox");
    if (!items.length || !lightbox) return;

    const lbImgWrap = lightbox.querySelector(".shot");
    const lbCaption = lightbox.querySelector(".lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    function open(item) {
      const src = item.getAttribute("data-img");
      const caption = item.getAttribute("data-caption") || "";
      lbImgWrap.innerHTML =
        '<img src="' + src + '" alt="' + caption + '" onerror="this.parentElement.innerHTML=\'' +
        '<div class=\\\'shot-fallback\\\'><i class=\\\'fa-solid fa-image\\\' aria-hidden=\\\'true\\\'></i>' +
        '<span>' + caption.replace(/'/g, "") + '</span></div>\'">';
      lbCaption.textContent = caption;
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () { open(item); });
    });
    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------------------------------------------------------------------
     7. Footer year
     --------------------------------------------------------------------- */
  function setupFooterYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = "2026";
    });
  }
})();