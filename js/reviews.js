/**
 * SnackCity — Customer Reviews Horizontal Slide Carousel (Clearly Labelled Placeholders)
 */
(function () {
  "use strict";

  const data = window.SNACKCITY_REVIEWS;
  const app = window.SnackCityApp;
  if (!data || !app) return;

  const esc = app.escapeHtml;

  document.addEventListener("DOMContentLoaded", () => {
    const noticeMount = document.getElementById("reviews-notice");
    const viewport = document.querySelector(".carousel-viewport");
    const track = document.getElementById("reviews-track");
    const dotsMount = document.getElementById("reviews-dots");
    const prevBtn = document.getElementById("reviews-prev");
    const nextBtn = document.getElementById("reviews-next");
    if (!track || !viewport) return;

    if (noticeMount) noticeMount.textContent = data.notice;

    track.innerHTML = data.reviews
      .map(
        (rev) => `
        <article class="review-card">
          <div>
            <div class="review-rating-bar">
              <span aria-hidden="true">&#9734;&#9734;&#9734;&#9734;&#9734;</span>
              <span>${esc(rev.ratingLabel)}</span>
            </div>
            <p class="review-quote" style="margin-top:1rem;">${esc(rev.reviewText)}</p>
          </div>
          <div class="review-author">
            <div class="review-avatar" aria-hidden="true">${esc(rev.avatarInitials)}</div>
            <div>
              <div class="review-author-name">${esc(rev.customerName)}</div>
              <div class="review-author-branch">${esc(rev.branch)} &bull; ${esc(rev.dateLabel)}</div>
            </div>
          </div>
        </article>`
      )
      .join("");

    let currentIndex = 0;
    let scrollTick = null;

    function getStepSize() {
      const firstCard = track.querySelector(".review-card");
      if (!firstCard) return 320;
      const gap = parseFloat(getComputedStyle(track).gap || "16");
      return firstCard.getBoundingClientRect().width + gap;
    }

    function getMaxIndex() {
      const visible = window.innerWidth <= 720 ? 1 : 2;
      return Math.max(0, data.reviews.length - visible);
    }

    function renderDots() {
      if (!dotsMount) return;
      const maxIdx = getMaxIndex();
      if (currentIndex > maxIdx) currentIndex = maxIdx;

      dotsMount.innerHTML = Array.from({ length: maxIdx + 1 }, (_, i) => {
        const active = i === currentIndex ? " is-active" : "";
        return `<button type="button" class="carousel-dot${active}" data-index="${i}" aria-label="Show review slide ${i + 1}"></button>`;
      }).join("");

      dotsMount.querySelectorAll(".carousel-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          goToSlide(Number(dot.dataset.index));
        });
      });
    }

    function goToSlide(index) {
      const maxIdx = getMaxIndex();
      currentIndex = Math.max(0, Math.min(index, maxIdx));
      viewport.scrollTo({
        left: currentIndex * getStepSize(),
        behavior: "smooth"
      });
      renderDots();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const target = currentIndex <= 0 ? getMaxIndex() : currentIndex - 1;
        goToSlide(target);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const target = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
        goToSlide(target);
      });
    }

    viewport.addEventListener(
      "scroll",
      () => {
        if (scrollTick) window.cancelAnimationFrame(scrollTick);
        scrollTick = window.requestAnimationFrame(() => {
          const step = getStepSize();
          if (step > 0) {
            const maxIdx = getMaxIndex();
            currentIndex = Math.max(0, Math.min(maxIdx, Math.round(viewport.scrollLeft / step)));
            renderDots();
          }
        });
      },
      { passive: true }
    );

    window.addEventListener("resize", renderDots);
    renderDots();
  });
})();
