// Renders all 34 paintings one after another on index.html
// with brochure-inspired editorial rhythm and smooth category filtering.

(function () {
  const sequenceEl = document.getElementById("gallery-sequence");
  const filterBarEl = document.getElementById("filter-bar");
  const countNoteEl = document.getElementById("gallery-count-note");
  const metaCountEl = document.getElementById("meta-count");

  const categories = ["All", "Sacred & Temple", "Landscapes & Coast", "Portraits & Heritage", "Village & Pastoral"];
  const alignmentPattern = ["align-center", "align-left", "align-right", "align-center", "align-left", "align-right"];

  let activeCategory = "All";
  let observer = null;

  function padNumber(num) {
    return String(num).padStart(2, "0");
  }

  function countFor(category) {
    if (category === "All") return PAINTINGS.length;
    return PAINTINGS.filter((p) => p.category === category).length;
  }

  function renderFilters() {
    filterBarEl.innerHTML = "";
    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (category === activeCategory ? " is-active" : "");
      btn.setAttribute("aria-pressed", String(category === activeCategory));
      btn.innerHTML = `${category}<span class="filter-count">${countFor(category)}</span>`;
      btn.addEventListener("click", () => {
        if (activeCategory === category) return;
        activeCategory = category;
        renderFilters();
        renderGallery();
      });
      filterBarEl.appendChild(btn);
    });
  }

  function setupRevealObserver() {
    if (observer) observer.disconnect();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = sequenceEl.querySelectorAll(".exhibit-item");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 }
    );

    items.forEach((el, index) => {
      // Reveal the first painting immediately on load
      if (index === 0) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  function renderGallery() {
    const list = activeCategory === "All"
      ? PAINTINGS
      : PAINTINGS.filter((p) => p.category === activeCategory);

    if (activeCategory === "All") {
      countNoteEl.textContent = `Showing all ${list.length} paintings one after another in exhibition order`;
    } else {
      countNoteEl.textContent = `Showing ${list.length} paintings in "${activeCategory}"`;
    }

    sequenceEl.innerHTML = "";

    list.forEach((painting, idx) => {
      const article = document.createElement("article");
      const alignClass = alignmentPattern[idx % alignmentPattern.length];
      article.className = `exhibit-item ${alignClass}` + (painting.orientation === "portrait" ? " is-portrait" : "");
      article.id = painting.id;

      const link = document.createElement("a");
      link.className = "exhibit-link";
      link.href = `painting.html?id=${encodeURIComponent(painting.id)}`;
      link.setAttribute("aria-label", `Open painting ${padNumber(painting.number)}: ${painting.title}`);

      const frame = document.createElement("div");
      frame.className = "painting-frame";

      const img = document.createElement("img");
      img.src = painting.thumb;
      img.alt = `${painting.title} — ${painting.mood}`;
      img.width = painting.width;
      img.height = painting.height;
      img.loading = idx < 2 ? "eager" : "lazy";
      img.decoding = "async";

      frame.appendChild(img);

      const plaque = document.createElement("div");
      plaque.className = "exhibit-plaque";
      plaque.innerHTML = `
        <div class="exhibit-plaque-left">
          <span class="exhibit-index">Plate ${padNumber(painting.number)} · ${painting.category}</span>
          <h2 class="exhibit-title">${painting.title}</h2>
          <p class="exhibit-mood">${painting.mood}</p>
        </div>
        <span class="exhibit-cta">View Painting →</span>
      `;

      link.appendChild(frame);
      link.appendChild(plaque);
      article.appendChild(link);
      sequenceEl.appendChild(article);
    });

    setupRevealObserver();
  }

  metaCountEl.textContent = `${PAINTINGS.length} Paintings`;
  renderFilters();
  renderGallery();
})();
