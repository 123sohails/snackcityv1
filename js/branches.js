/**
 * SnackCity — Featured Branches Carousel, Interactive Map + Vertical Locator & Media Modals
 */
(function () {
  "use strict";

  const data = window.SNACKCITY_BRANCHES;
  const app = window.SnackCityApp;
  if (!data || !app) return;

  const esc = app.escapeHtml;

  document.addEventListener("DOMContentLoaded", () => {
    renderFeaturedCarousel();
    initLocatorAndMap();
    setupMediaModal();
  });

  let activeModalTimer = null;

  /* ========================================================================
     1. Featured Branches Horizontal Carousel
     ======================================================================== */
  function renderFeaturedCarousel() {
    const viewport = document.getElementById("featured-branches-viewport");
    const track = document.getElementById("featured-branches-track");
    const dotsMount = document.getElementById("featured-dots");
    const prevBtn = document.getElementById("featured-prev");
    const nextBtn = document.getElementById("featured-next");
    if (!track || !viewport) return;

    track.innerHTML = data.featuredBranches
      .map((branch) => {
        const mainPhoto = branch.photos[0];
        const thumbsHtml = branch.photos
          .map(
            (photo, idx) => `
            <button type="button"
                    class="branch-thumb${idx === 0 ? " is-active" : ""}"
                    data-branch-id="${esc(branch.id)}"
                    data-photo-idx="${idx}"
                    aria-label="View photo ${idx + 1} of ${esc(branch.name)}">
              <img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" width="320" height="240">
            </button>`
          )
          .join("");

        return `
          <article class="featured-branch-card" data-branch-card="${esc(branch.id)}">
            <div class="branch-media-col">
              <div class="branch-main-photo" data-open-lightbox="${esc(branch.id)}" tabindex="0" role="button" aria-label="Open full-size gallery for ${esc(branch.name)}">
                <img src="${esc(mainPhoto.src)}" alt="${esc(mainPhoto.alt)}" loading="lazy" width="900" height="560">
              </div>
              <div class="branch-thumbs">
                ${thumbsHtml}
                <button type="button"
                        class="branch-thumb branch-video-btn"
                        data-open-video="${esc(branch.id)}"
                        aria-label="Play branch video preview for ${esc(branch.name)}">
                  <span aria-hidden="true" style="font-size:1.1rem;">&#9654;</span>
                  <span>Video (${esc(branch.video.duration)})</span>
                </button>
              </div>
            </div>
            <div class="branch-info-col">
              <div>
                <div class="card-meta-row">
                  <span class="tag">${esc(branch.city)}</span>
                  <span class="tag tag--placeholder">${esc(branch.badge)}</span>
                </div>
                <h3 style="font-size:1.25rem;margin-top:0.35rem;">${esc(branch.name)}</h3>
                <p style="color:var(--sc-ink-muted);font-size:0.92rem;margin-bottom:0;">${esc(branch.description)}</p>
                <dl class="branch-details-list">
                  <div>
                    <dt>Address</dt>
                    <dd>${esc(branch.address)}</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd><a href="tel:${esc(branch.phone)}" style="text-decoration:underline;">${esc(branch.phoneLabel)}</a></dd>
                  </div>
                </dl>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
                <button type="button" class="btn btn--primary btn--sm" data-open-video="${esc(branch.id)}">
                  Watch Video
                </button>
                <a class="btn btn--outline btn--sm" href="${esc(branch.mapsUrl)}" target="_blank" rel="noopener noreferrer">
                  Directions (City Pin)
                </a>
              </div>
            </div>
          </article>`;
      })
      .join("");

    // Thumbnail switch
    track.querySelectorAll("[data-photo-idx]").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const branchId = thumb.dataset.branchId;
        const idx = Number(thumb.dataset.photoIdx);
        const branch = data.featuredBranches.find((b) => b.id === branchId);
        const card = track.querySelector(`[data-branch-card="${branchId}"]`);
        if (!branch || !card) return;
        const mainImg = card.querySelector(".branch-main-photo img");
        mainImg.classList.remove("is-img-swapping");
        void mainImg.offsetWidth;
        mainImg.src = branch.photos[idx].src;
        mainImg.alt = branch.photos[idx].alt;
        mainImg.classList.add("is-img-swapping");
        card.querySelectorAll("[data-photo-idx]").forEach((t) => t.classList.remove("is-active"));
        thumb.classList.add("is-active");
      });
    });

    // Lightbox trigger
    track.querySelectorAll("[data-open-lightbox]").forEach((el) => {
      const openPhoto = () => {
        const branch = data.featuredBranches.find((b) => b.id === el.dataset.openLightbox);
        if (!branch) return;
        const activeThumb = el.closest("[data-branch-card]").querySelector("[data-photo-idx].is-active");
        const idx = activeThumb ? Number(activeThumb.dataset.photoIdx) : 0;
        openPhotoModal(branch.name, branch.photos[idx]);
      };
      el.addEventListener("click", openPhoto);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPhoto();
        }
      });
    });

    // Video trigger
    track.querySelectorAll("[data-open-video]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const branch = data.featuredBranches.find((b) => b.id === btn.dataset.openVideo);
        if (branch) openVideoModal(branch);
      });
    });

    // Carousel navigation
    let currentIndex = 0;
    let scrollTick = null;

    function getStep() {
      const first = track.querySelector(".featured-branch-card");
      if (!first) return 360;
      const gap = parseFloat(getComputedStyle(track).gap || "24");
      return first.getBoundingClientRect().width + gap;
    }

    function getMaxIndex() {
      const visible = window.innerWidth <= 960 ? 1 : 2;
      return Math.max(0, data.featuredBranches.length - visible);
    }

    function renderDots() {
      if (!dotsMount) return;
      const maxIdx = getMaxIndex();
      if (currentIndex > maxIdx) currentIndex = maxIdx;
      dotsMount.innerHTML = Array.from({ length: maxIdx + 1 }, (_, i) => {
        const active = i === currentIndex ? " is-active" : "";
        return `<button type="button" class="carousel-dot${active}" data-index="${i}" aria-label="Show featured branch slide ${i + 1}"></button>`;
      }).join("");
      dotsMount.querySelectorAll(".carousel-dot").forEach((dot) => {
        dot.addEventListener("click", () => goTo(Number(dot.dataset.index)));
      });
    }

    function goTo(idx) {
      const maxIdx = getMaxIndex();
      currentIndex = Math.max(0, Math.min(idx, maxIdx));
      viewport.scrollTo({ left: currentIndex * getStep(), behavior: "smooth" });
      renderDots();
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goTo(currentIndex <= 0 ? getMaxIndex() : currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(currentIndex >= getMaxIndex() ? 0 : currentIndex + 1));

    viewport.addEventListener(
      "scroll",
      () => {
        if (scrollTick) window.cancelAnimationFrame(scrollTick);
        scrollTick = window.requestAnimationFrame(() => {
          const step = getStep();
          if (step > 0) {
            currentIndex = Math.max(0, Math.min(getMaxIndex(), Math.round(viewport.scrollLeft / step)));
            renderDots();
          }
        });
      },
      { passive: true }
    );

    window.addEventListener("resize", renderDots);
    renderDots();
  }

  /* ========================================================================
     2. Split Interactive Regional Map + Vertical Searchable Branch Locator
     ======================================================================== */
  function initLocatorAndMap() {
    const regionTabsMount = document.getElementById("locator-region-tabs");
    const searchInput = document.getElementById("city-search-input");
    const countLabel = document.getElementById("city-count-label");
    const listMount = document.getElementById("locator-list");
    const loadMoreBtn = document.getElementById("load-more-cities");
    const mapSvg = document.getElementById("south-india-map");
    const mapTitle = document.getElementById("map-selected-city");
    const mapAddress = document.getElementById("map-selected-address");
    const mapLink = document.getElementById("map-selected-link");

    if (!listMount || !mapSvg) return;

    const states = ["All", "Andhra Pradesh", "Karnataka", "Telangana"];
    let activeState = "All";
    let searchQuery = "";
    let visibleLimit = 6;
    let selectedId = data.directoryCities[0].id;

    function getFilteredCities() {
      const q = searchQuery.trim().toLowerCase();
      return data.directoryCities.filter((item) => {
        const matchState = activeState === "All" || item.state === activeState;
        const matchQuery = !q || item.city.toLowerCase().includes(q) || item.state.toLowerCase().includes(q);
        return matchState && matchQuery;
      });
    }

    function renderRegionTabs() {
      if (!regionTabsMount) return;
      regionTabsMount.innerHTML = states
        .map((st) => {
          const count = st === "All"
            ? data.directoryCities.length
            : data.directoryCities.filter((c) => c.state === st).length;
          const active = st === activeState ? " is-active" : "";
          return `
            <button type="button" class="filter-btn${active}" data-state="${esc(st)}" aria-pressed="${st === activeState}">
              ${esc(st)} (${count})
            </button>`;
        })
        .join("");

      regionTabsMount.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeState = btn.dataset.state;
          visibleLimit = 6;
          const filtered = getFilteredCities();
          if (filtered.length && !filtered.some((c) => c.id === selectedId)) {
            selectedId = filtered[0].id;
          }
          renderAll();
        });
      });
    }

    function projectCoords(lat, lon) {
      // Bounding box covering Bhainsa (19.1N) to Bengaluru (12.9N) and 75.8E to 83.8E
      const x = 44 + ((lon - 75.8) / (83.8 - 75.8)) * 412;
      const y = 36 + ((19.6 - lat) / (19.6 - 12.3)) * 348;
      return { x: Math.round(x), y: Math.round(y) };
    }

    function renderMap(filtered) {
      const selected = data.directoryCities.find((c) => c.id === selectedId) || filtered[0] || data.directoryCities[0];
      if (selected) {
        selectedId = selected.id;
        if (mapTitle) mapTitle.textContent = `${selected.city}, ${selected.state}`;
        if (mapAddress) mapAddress.textContent = selected.address;
        if (mapLink) mapLink.href = selected.mapsUrl;
      }

      const pinsSvg = filtered
        .map((item) => {
          const { x, y } = projectCoords(item.lat, item.lon);
          const isSelected = item.id === selectedId;
          const r = isSelected ? 9 : 6;
          return `
            <g class="map-pin-btn${isSelected ? " is-active" : ""}" data-map-id="${esc(item.id)}" tabindex="0" role="button" aria-label="Select ${esc(item.city)}, ${esc(item.state)}">
              ${isSelected ? `<circle cx="${x}" cy="${y}" r="18" fill="rgba(242, 198, 68, 0.25)"/>` : ""}
              <circle class="map-pin-dot" cx="${x}" cy="${y}" r="${r}" />
              ${
                isSelected
                  ? `<text x="${x}" y="${y - 14}" text-anchor="middle" fill="#F2C644" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">${esc(item.city)}</text>`
                  : ""
              }
            </g>`;
        })
        .join("");

      mapSvg.innerHTML = `
        <rect x="0" y="0" width="500" height="420" fill="none"/>
        <!-- Stylized Regional Grid & State Zone Guides -->
        <g stroke="rgba(255,255,255,0.07)" stroke-width="1">
          <line x1="0" y1="105" x2="500" y2="105"/>
          <line x1="0" y1="210" x2="500" y2="210"/>
          <line x1="0" y1="315" x2="500" y2="315"/>
          <line x1="125" y1="0" x2="125" y2="420"/>
          <line x1="250" y1="0" x2="250" y2="420"/>
          <line x1="375" y1="0" x2="375" y2="420"/>
        </g>
        <!-- Stylized Regional Clusters -->
        <path d="M125 32 L245 32 L280 120 L145 140 Z" fill="rgba(242,198,68,0.05)" stroke="rgba(242,198,68,0.22)" stroke-dasharray="4 4"/>
        <path d="M145 145 L285 125 L465 95 L425 220 L315 365 L235 350 L205 235 Z" fill="rgba(242,198,68,0.08)" stroke="rgba(242,198,68,0.3)"/>
        <path d="M55 155 L195 160 L225 355 L145 392 L65 340 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" stroke-dasharray="4 4"/>

        <text x="195" y="65" fill="rgba(255,255,255,0.34)" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="2">TELANGANA</text>
        <text x="275" y="215" fill="rgba(242,198,68,0.42)" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" letter-spacing="2">ANDHRA PRADESH</text>
        <text x="85" y="295" fill="rgba(255,255,255,0.34)" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="2">KARNATAKA</text>
        ${pinsSvg}
      `;

      mapSvg.querySelectorAll("[data-map-id]").forEach((pin) => {
        const selectPin = () => {
          selectedId = pin.dataset.mapId;
          const idx = filtered.findIndex((c) => c.id === selectedId);
          if (idx >= visibleLimit) visibleLimit = idx + 1;
          renderAll();
        };
        pin.addEventListener("click", selectPin);
        pin.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectPin();
          }
        });
      });
    }

    function renderList(filtered) {
      const visible = filtered.slice(0, visibleLimit);

      if (countLabel) {
        countLabel.textContent = `Showing ${visible.length} of ${filtered.length} brochure-listed cities (${data.directoryCities.length} total)`;
      }

      if (!visible.length) {
        listMount.innerHTML = `
          <div class="branch-compact-card">
            <p style="margin:0;color:var(--sc-ink-muted);">
              No matching city in the 2026 brochure list. Call HQ at <a href="tel:+919652354245" style="text-decoration:underline;">+91-9652354245</a> to check new outlet openings.
            </p>
          </div>`;
      } else {
        listMount.innerHTML = visible
          .map((item) => {
            const selectedCls = item.id === selectedId ? " is-selected" : "";
            const photosBtn = item.hasMedia
              ? `<button type="button" class="btn btn--outline btn--sm" data-open-featured-media="${esc(item.featuredId)}">Photos</button>`
              : "";

            return `
              <article class="branch-compact-card${selectedCls}" data-city-id="${esc(item.id)}">
                <div class="branch-compact-head">
                  <div>
                    <h3>${esc(item.city)}</h3>
                    <span style="font-size:0.8rem;font-weight:600;color:var(--sc-ink-muted);">${esc(item.state)}</span>
                  </div>
                  <span class="tag${item.id === "proddatur" ? "" : " tag--placeholder"}">
                    ${item.id === "proddatur" ? "Founding City" : "Listed City"}
                  </span>
                </div>
                <p class="branch-compact-addr">${esc(item.address)}</p>
                <div class="branch-compact-actions">
                  <button type="button" class="btn btn--primary btn--sm" data-locate-id="${esc(item.id)}">
                    Locate on Map
                  </button>
                  <a class="btn btn--outline btn--sm" href="tel:${esc(item.phone)}">Call HQ</a>
                  <a class="btn btn--outline btn--sm" href="${esc(item.mapsUrl)}" target="_blank" rel="noopener noreferrer">Directions</a>
                  ${photosBtn}
                </div>
              </article>`;
          })
          .join("");
      }

      if (loadMoreBtn) {
        const hasMore = filtered.length > visible.length;
        loadMoreBtn.style.display = hasMore ? "inline-flex" : "none";
        if (hasMore) {
          const remaining = filtered.length - visible.length;
          loadMoreBtn.textContent = `Load More Cities (${remaining} remaining)`;
        }
      }

      listMount.querySelectorAll("[data-locate-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedId = btn.dataset.locateId;
          renderAll();
        });
      });

      listMount.querySelectorAll("[data-open-featured-media]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const branch = data.featuredBranches.find((b) => b.id === btn.dataset.openFeaturedMedia);
          if (branch) openPhotoModal(branch.name, branch.photos[0]);
        });
      });
    }

    function renderAll() {
      const filtered = getFilteredCities();
      renderRegionTabs();
      renderList(filtered);
      renderMap(filtered);
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        visibleLimit = 6;
        renderAll();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        visibleLimit += 6;
        renderAll();
      });
    }

    renderAll();
  }

  /* ========================================================================
     3. Lightbox Photo & Interactive Video Preview Modal
     ======================================================================== */
  function setupMediaModal() {
    const modal = document.getElementById("branch-media-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal || !closeBtn) return;

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      if (activeModalTimer) {
        clearInterval(activeModalTimer);
        activeModalTimer = null;
      }
      const body = document.getElementById("modal-body");
      if (body) body.innerHTML = "";
    }

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  function openPhotoModal(title, photo) {
    const modal = document.getElementById("branch-media-modal");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = `${title} — ${photo.caption}`;
    bodyEl.innerHTML = `
      <div class="video-stage">
        <img src="${esc(photo.src)}" alt="${esc(photo.alt)}">
      </div>
      <p style="margin:0.85rem 0 0;font-size:0.88rem;color:rgba(255,255,255,0.75);">${esc(photo.caption)}</p>
    `;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function openVideoModal(branch) {
    const modal = document.getElementById("branch-media-modal");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = branch.video.title;

    if (branch.video.videoUrl) {
      bodyEl.innerHTML = `
        <div class="video-stage">
          <video controls autoplay playsinline poster="${esc(branch.video.poster)}">
            <source src="${esc(branch.video.videoUrl)}" type="video/mp4">
          </video>
        </div>`;
    } else {
      bodyEl.innerHTML = `
        <div class="video-stage is-playing" id="preview-video-stage">
          <img src="${esc(branch.video.poster)}" alt="${esc(branch.video.title)}">
        </div>
        <div class="video-controls-bar">
          <button type="button" class="btn btn--primary btn--sm" id="preview-play-toggle">Pause</button>
          <div class="video-progress" aria-label="Preview reel progress">
            <div class="video-progress-fill" id="preview-progress-fill"></div>
          </div>
          <span style="font-size:0.82rem;font-variant-numeric:tabular-nums;" id="preview-time-label">0:00 / ${esc(branch.video.duration)}</span>
        </div>
        <p style="margin:0.85rem 0 0;font-size:0.86rem;color:rgba(255,255,255,0.72);">
          ${esc(branch.video.storyboardCaption)}
        </p>
      `;

      let playing = true;
      let elapsed = 0;
      const total = 18;
      const toggleBtn = document.getElementById("preview-play-toggle");
      const stage = document.getElementById("preview-video-stage");
      const fill = document.getElementById("preview-progress-fill");
      const timeLbl = document.getElementById("preview-time-label");

      activeModalTimer = setInterval(() => {
        if (!playing) return;
        elapsed = (elapsed + 0.25) % total;
        if (fill) fill.style.width = `${(elapsed / total) * 100}%`;
        if (timeLbl) {
          const secs = Math.floor(elapsed).toString().padStart(2, "0");
          timeLbl.textContent = `0:${secs} / ${branch.video.duration}`;
        }
      }, 250);

      if (toggleBtn && stage) {
        toggleBtn.addEventListener("click", () => {
          playing = !playing;
          toggleBtn.textContent = playing ? "Pause" : "Play";
          stage.classList.toggle("is-playing", playing);
        });
      }
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }
})();
