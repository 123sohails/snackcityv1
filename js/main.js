/**
 * SnackCity — Shared Shell, Navigation, Scroll Reveals & Utilities
 */
(function () {
  "use strict";

  const site = window.SNACKCITY_SITE;
  if (!site) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const currentPage = document.body.dataset.page || "home";

    const navHtml = site.navigation
      .map((item) => {
        const active = item.id === currentPage ? " is-active" : "";
        const aria = item.id === currentPage ? ' aria-current="page"' : "";
        return `<a class="nav-link${active}" href="${escapeHtml(item.href)}"${aria}>${escapeHtml(item.label)}</a>`;
      })
      .join("");

    const mobileNavHtml = site.navigation
      .map((item) => {
        const active = item.id === currentPage ? " is-active" : "";
        const aria = item.id === currentPage ? ' aria-current="page"' : "";
        return `<a class="mobile-nav-link${active}" href="${escapeHtml(item.href)}"${aria}><span>${escapeHtml(item.label)}</span><span aria-hidden="true">&rarr;</span></a>`;
      })
      .join("");

    mount.innerHTML = `
      <header class="site-header" id="site-header">
        <div class="container nav-inner">
          <a class="brand-link" href="index.html" aria-label="SnackCity Home">
            <img class="brand-logo-img" src="${escapeHtml(site.logo.src)}" alt="${escapeHtml(site.logo.alt)}" width="54" height="54">
            <span class="brand-lockup">
              <span class="brand-lockup-name">SnackCity<sup style="font-size:0.6em;">&reg;</sup></span>
              <span class="brand-lockup-sub">Crave It &bull; Taste It &bull; Love It</span>
            </span>
          </a>
          <nav class="nav-links" aria-label="Primary Navigation">
            ${navHtml}
          </nav>
          <div class="nav-actions">
            <a class="btn btn--primary btn--sm" href="franchise.html#enquire">Franchise Enquiry</a>
            <button class="nav-toggle" id="nav-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
              <span class="nav-toggle-lines" aria-hidden="true">
                <span></span><span></span><span></span>
              </span>
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <nav class="mobile-nav-list" aria-label="Mobile Navigation">
          ${mobileNavHtml}
        </nav>
        <div class="mobile-drawer-meta">
          <a class="btn btn--primary" href="franchise.html#enquire">Franchise Enquiry</a>
          <div>
            <strong>Headquarters:</strong> ${escapeHtml(site.contact.headquarters)}<br>
            <strong>Phone:</strong> <a href="${escapeHtml(site.contact.phoneHref)}">${escapeHtml(site.contact.phone)}</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;

    const navLinks = site.navigation
      .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
      .join("");

    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand-box">
                <img class="brand-logo-img" src="${escapeHtml(site.logo.src)}" alt="${escapeHtml(site.logo.alt)}" width="54" height="54">
                <span class="brand-lockup" style="margin-left:0.65rem;">
                  <span class="brand-lockup-name">SnackCity<sup style="font-size:0.6em;">&reg;</sup></span>
                  <span class="brand-lockup-sub">Est. ${site.establishedYear} &bull; Proddatur</span>
                </span>
              </div>
              <p>${escapeHtml(site.closingLine)}</p>
              <p style="font-size:0.85rem;color:rgba(255,255,255,0.62);">
                Founded in ${site.establishedYear} by ${escapeHtml(site.leadership.founder)} &bull; Co-Founders: ${escapeHtml(site.leadership.coFounders)}
              </p>
            </div>
            <div>
              <h2 class="footer-heading">Navigation</h2>
              <ul class="footer-links">${navLinks}</ul>
            </div>
            <div>
              <h2 class="footer-heading">Contact HQ</h2>
              <ul class="footer-links">
                <li><a href="${escapeHtml(site.contact.phoneHref)}">${escapeHtml(site.contact.phone)}</a></li>
                <li><a href="${escapeHtml(site.contact.emailHref)}">${escapeHtml(site.contact.email)}</a></li>
                <li>${escapeHtml(site.contact.headquarters)}</li>
                <li><a href="${escapeHtml(site.contact.website)}" target="_blank" rel="noopener noreferrer">www.snackcity.co.in</a></li>
              </ul>
            </div>
            <div>
              <h2 class="footer-heading">Follow Us</h2>
              <ul class="footer-links">
                <li>Instagram: ${escapeHtml(site.contact.socialHandle)}</li>
                <li>Facebook: ${escapeHtml(site.contact.socialHandle)}</li>
                <li>YouTube: ${escapeHtml(site.contact.socialHandle)}</li>
                <li style="margin-top:0.5rem;"><a class="btn btn--primary btn--sm" href="franchise.html#enquire">Become a Partner</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${year} SnackCity&reg;. All rights reserved.</span>
            <span>Official info sourced from SnackCity Franchise Brochure 2026 &bull; Marked slots denote replaceable placeholders.</span>
          </div>
        </div>
      </footer>
    `;
  }

  function setupMobileDrawer() {
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupScrollEffects() {
    const header = document.getElementById("site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window) || window.location.hash) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("reveal-ready");

    function revealVisibleNow() {
      const vh = window.innerHeight || 900;
      revealEls.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 100) {
          el.classList.add("is-visible");
        }
      });
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 100) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
    );

    revealEls.forEach((el) => io.observe(el));
    revealVisibleNow();
    window.addEventListener("scroll", revealVisibleNow, { passive: true });
    window.addEventListener("hashchange", () => {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    });
    setTimeout(revealVisibleNow, 300);
  }

  window.SnackCityApp = {
    escapeHtml,
    refreshReveals: setupScrollEffects
  };

  function initShell() {
    renderHeader();
    renderFooter();
    setupMobileDrawer();
    setupScrollEffects();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShell);
  } else {
    initShell();
  }
})();
