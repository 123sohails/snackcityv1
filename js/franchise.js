/**
 * SnackCity — Franchise Models, Setup Cost Breakdown, Training & Enquiry Form
 */
(function () {
  "use strict";

  const data = window.SNACKCITY_FRANCHISE;
  const site = window.SNACKCITY_SITE;
  const app = window.SnackCityApp;
  if (!data || !site || !app) return;

  const esc = app.escapeHtml;

  document.addEventListener("DOMContentLoaded", () => {
    renderModels();
    renderComparison();
    renderSetupCost();
    renderAdvantages();
    renderPillars();
    renderTraining();
    renderMarketing();
    setupEnquiryForm();
  });

  function renderModels() {
    const mount = document.getElementById("franchise-models-grid");
    const tabsMount = document.getElementById("franchise-mobile-tabs");
    if (!mount) return;

    mount.innerHTML = data.models
      .map((model, idx) => {
        const featuredCls = model.featured ? " franchise-card--featured" : "";
        const tagCls = model.featured ? "tag tag--dark" : "tag";
        const bullets = model.highlights.map((pt) => `<li>${esc(pt)}</li>`).join("");

        return `
          <article class="franchise-card${featuredCls}" data-model-idx="${idx}">
            <div class="card-media">
              <img src="${esc(model.image)}" alt="${esc(model.name)} placeholder visual" loading="lazy" width="800" height="600">
            </div>
            <div class="card-body">
              <div class="card-meta-row">
                <span class="${tagCls}">${esc(model.badge)}</span>
              </div>
              <h3 class="card-title" style="font-size:1.4rem;">${esc(model.name)}</h3>
              <p class="card-desc" style="flex:0;">${esc(model.summary)}</p>
              <div class="franchise-space-box">
                <span>Minimum Area</span>
                <strong>${esc(model.minSpace)}</strong>
              </div>
              <ul class="check-list">${bullets}</ul>
              <p style="font-size:0.84rem;color:var(--sc-ink-muted);margin-top:auto;margin-bottom:1rem;padding-top:0.75rem;border-top:1px solid var(--sc-border);">
                <strong>Investment Note:</strong> ${esc(model.investmentNote)}
              </p>
              <a class="btn btn--primary" href="#enquire" data-select-model="${esc(model.name)}">
                Enquire for ${esc(model.name)}
              </a>
            </div>
          </article>`;
      })
      .join("");

    if (tabsMount) {
      tabsMount.innerHTML = data.models
        .map(
          (model, idx) => `
          <button type="button" class="franchise-tab-pill${idx === 0 ? " is-active" : ""}" data-tab-idx="${idx}">
            ${esc(model.name.replace(" Model", ""))} (${esc(model.minSpace.replace(" Sq.Ft", ""))})
          </button>`
        )
        .join("");

      const pills = tabsMount.querySelectorAll(".franchise-tab-pill");
      const cards = mount.querySelectorAll(".franchise-card");

      function setActivePill(activeIdx) {
        pills.forEach((p, i) => p.classList.toggle("is-active", i === activeIdx));
      }

      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const idx = Number(pill.dataset.tabIdx);
          const card = cards[idx];
          if (!card) return;
          mount.scrollTo({
            left: card.offsetLeft - mount.offsetLeft,
            behavior: "smooth"
          });
          setActivePill(idx);
        });
      });

      let tick = null;
      mount.addEventListener(
        "scroll",
        () => {
          if (tick) window.cancelAnimationFrame(tick);
          tick = window.requestAnimationFrame(() => {
            const firstCard = cards[0];
            if (!firstCard) return;
            const gap = parseFloat(getComputedStyle(mount).gap || "16");
            const step = firstCard.getBoundingClientRect().width + gap;
            if (step > 0) {
              const idx = Math.max(0, Math.min(cards.length - 1, Math.round(mount.scrollLeft / step)));
              setActivePill(idx);
            }
          });
        },
        { passive: true }
      );
    }

    mount.querySelectorAll("[data-select-model]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const select = document.getElementById("enquiry-model");
        if (select) select.value = btn.dataset.selectModel;
      });
    });
  }

  function renderComparison() {
    const mount = document.getElementById("franchise-comparison-body");
    if (!mount) return;

    const rows = [
      { label: "Minimum Space (Sq.Ft)", fn: (m) => m.minSpace },
      { label: "Seating & Format", fn: (m) => m.comparison.seating },
      { label: "Kitchen Configuration", fn: (m) => m.comparison.kitchen },
      { label: "Menu Focus", fn: (m) => m.comparison.menuFocus },
      { label: "Ideal Location", fn: (m) => m.comparison.locationFit },
      { label: "Staffing & Training", fn: (m) => m.comparison.staffing }
    ];

    mount.innerHTML = rows
      .map(
        (r) => `
        <tr>
          <th scope="row">${esc(r.label)}</th>
          ${data.models.map((m) => `<td>${esc(r.fn(m))}</td>`).join("")}
        </tr>`
      )
      .join("");
  }

  function renderSetupCost() {
    const body = document.getElementById("setup-cost-body");
    const note = document.getElementById("setup-cost-note");
    if (note) note.textContent = data.setupCost.note;
    if (!body) return;

    const rowsHtml = data.setupCost.rows
      .map(
        (r) => `
        <tr>
          <td><strong>${esc(r.item)}</strong></td>
          <td>${esc(r.detail)}</td>
          <td style="white-space:nowrap;font-family:var(--font-display);font-weight:700;">${esc(r.minimum)}</td>
        </tr>`
      )
      .join("");

    body.innerHTML =
      rowsHtml +
      `<tr class="cost-total-row">
        <td>Total Cost (Approx.)</td>
        <td>Standard ${esc(data.setupCost.areaBasis)} outlet specification (Franchise fee is non-refundable)</td>
        <td style="white-space:nowrap;">${esc(data.setupCost.totalApprox)}</td>
      </tr>`;
  }

  function renderAdvantages() {
    const mount = document.getElementById("franchise-advantages-grid");
    if (!mount) return;

    mount.innerHTML = data.advantages
      .map(
        (adv) => `
        <article class="value-card">
          <h3>${esc(adv.title)}</h3>
          <p style="margin:0;color:var(--sc-ink-muted);">${esc(adv.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderPillars() {
    const mount = document.getElementById("franchise-pillars-grid");
    if (!mount) return;

    mount.innerHTML = data.pillars
      .map(
        (p) => `
        <article class="pillar-card">
          <span class="pillar-num">${esc(p.step)}</span>
          <h3 style="font-size:1.12rem;">${esc(p.title)}</h3>
          <ul class="check-list" style="margin-bottom:0;">
            ${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderTraining() {
    const mandate = document.getElementById("training-mandate");
    const staffMount = document.getElementById("staff-training-list");
    const mgrMount = document.getElementById("manager-training-list");
    if (mandate) mandate.textContent = data.training.mandate;
    if (staffMount) {
      staffMount.innerHTML = data.training.staff.map((t) => `<li>${esc(t)}</li>`).join("");
    }
    if (mgrMount) {
      mgrMount.innerHTML = data.training.manager.map((t) => `<li>${esc(t)}</li>`).join("");
    }
  }

  function renderMarketing() {
    const mount = document.getElementById("marketing-support-grid");
    if (!mount) return;
    mount.innerHTML = data.marketingSupport
      .map(
        (m) => `
        <div class="story-panel" style="padding:1.35rem;">
          <h3 style="font-size:1.05rem;">${esc(m.title)}</h3>
          <p style="margin:0;font-size:0.92rem;color:var(--sc-ink-muted);">${esc(m.detail)}</p>
        </div>`
      )
      .join("");
  }

  function setupEnquiryForm() {
    const form = document.getElementById("franchise-enquiry-form");
    const feedback = document.getElementById("enquiry-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const city = String(formData.get("city") || "").trim();
      const model = String(formData.get("model") || "").trim();

      if (!name || !phone || !city) {
        feedback.textContent = "Please complete your name, phone number, and target city before submitting.";
        feedback.classList.add("is-visible");
        return;
      }

      const subject = encodeURIComponent(`SnackCity Franchise Enquiry — ${model} (${city})`);
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nTarget City: ${city}\nInterested Model: ${model}\nNotes: ${String(formData.get("notes") || "").trim()}`
      );

      feedback.innerHTML = `
        <strong>Enquiry Preview Ready (Frontend-Only Demo):</strong> Thank you, ${esc(name)}.
        To connect directly with the SnackCity Franchise Desk regarding the <strong>${esc(model)}</strong> in <strong>${esc(city)}</strong>,
        call <a href="${esc(site.contact.phoneHref)}" style="text-decoration:underline;">${esc(site.contact.phone)}</a> or
        <a href="mailto:${esc(site.contact.email)}?subject=${subject}&body=${body}" style="text-decoration:underline;">send via your email app</a>.
      `;
      feedback.classList.add("is-visible");
    });
  }
})();
