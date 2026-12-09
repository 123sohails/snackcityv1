/**
 * SnackCity — Menu Categories & Filterable Placeholder Grid
 */
(function () {
  "use strict";

  const data = window.SNACKCITY_MENU;
  const app = window.SnackCityApp;
  if (!data || !app) return;

  const esc = app.escapeHtml;

  document.addEventListener("DOMContentLoaded", () => {
    const stripMount = document.getElementById("menu-category-strip");
    const filterMount = document.getElementById("menu-filter-bar");
    const gridMount = document.getElementById("menu-grid");
    const noteMount = document.getElementById("menu-pricing-note");
    if (!gridMount) return;

    if (noteMount) {
      noteMount.textContent = data.pricingNote;
    }

    if (stripMount) {
      stripMount.innerHTML = data.categories
        .map(
          (cat) => `
          <div class="cat-stat">
            <strong>${esc(cat.name)}</strong>
            <span>${esc(cat.countLabel)}</span>
          </div>`
        )
        .join("");
    }

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("category") || "all";
    const validIds = new Set(["all", ...data.categories.map((c) => c.id)]);
    if (!validIds.has(activeCategory)) activeCategory = "all";

    function renderFilters() {
      if (!filterMount) return;
      const buttons = [
        { id: "all", label: "All Categories" },
        ...data.categories.map((c) => ({ id: c.id, label: `${c.name} (${c.countLabel})` }))
      ];

      filterMount.innerHTML = buttons
        .map(
          (btn) => `
          <button type="button"
                  class="filter-btn${btn.id === activeCategory ? " is-active" : ""}"
                  data-category="${esc(btn.id)}"
                  aria-pressed="${btn.id === activeCategory}">
            ${esc(btn.label)}
          </button>`
        )
        .join("");

      filterMount.querySelectorAll(".filter-btn").forEach((el) => {
        el.addEventListener("click", () => {
          activeCategory = el.dataset.category;
          renderFilters();
          renderItems();
        });
      });
    }

    function renderItems() {
      const filtered =
        activeCategory === "all"
          ? data.items
          : data.items.filter((item) => item.category === activeCategory);

      gridMount.innerHTML = filtered
        .map(
          (item, idx) => `
          <article class="card is-entering" style="--stagger:${idx};">
            <div class="card-media">
              <img src="${esc(item.image)}" alt="${esc(item.categoryLabel)} placeholder photography" loading="lazy" width="800" height="600">
            </div>
            <div class="card-body">
              <div class="card-meta-row">
                <span class="tag">${esc(item.categoryLabel)}</span>
                <span class="tag tag--placeholder">${esc(item.badge)}</span>
              </div>
              <h3 class="card-title">${esc(item.name)}</h3>
              <p class="card-desc">${esc(item.description)}</p>
              <div class="card-footer">
                <span class="menu-price-pill">${esc(item.price)}</span>
                <span style="font-size:0.78rem;color:var(--sc-ink-muted);">Replaceable Slot</span>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    renderFilters();
    renderItems();
  });
})();
