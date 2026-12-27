// Renders the selected painting detail page (painting.html?id=p-XX)
// Left side: full-resolution painting inside matte-black exhibition frame
// Right side: "My Painting" description section, specs, and palette

(function () {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id") || PAINTINGS[0].id;

  let currentIndex = PAINTINGS.findIndex((p) => p.id === requestedId);
  if (currentIndex === -1) currentIndex = 0;

  const painting = PAINTINGS[currentIndex];
  const prevPainting = PAINTINGS[(currentIndex - 1 + PAINTINGS.length) % PAINTINGS.length];
  const nextPainting = PAINTINGS[(currentIndex + 1) % PAINTINGS.length];

  function padNumber(num) {
    return String(num).padStart(2, "0");
  }

  // Update page title
  document.title = `${painting.title} — Kittu's Art Gallery`;

  // Top bar counter
  document.getElementById("detail-counter").textContent =
    `Plate ${padNumber(painting.number)} of ${padNumber(PAINTINGS.length)}`;

  // Left side artwork
  const artworkCol = document.getElementById("detail-artwork-col");
  if (painting.orientation === "portrait") {
    artworkCol.classList.add("is-portrait");
  }

  const detailImg = document.getElementById("detail-image");
  detailImg.src = painting.full;
  detailImg.alt = `${painting.title} — ${painting.mood}`;
  detailImg.width = painting.width;
  detailImg.height = painting.height;

  // Right side description ("My Painting" section)
  document.getElementById("detail-title").textContent = painting.title;
  document.getElementById("detail-category").textContent = painting.category;
  document.getElementById("detail-mood").textContent = painting.mood;

  const descContainer = document.getElementById("detail-description");
  descContainer.innerHTML = "";
  painting.description.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    descContainer.appendChild(p);
  });

  // Curatorial specs
  document.getElementById("spec-plate").textContent =
    `No. ${padNumber(painting.number)} of ${PAINTINGS.length}`;
  document.getElementById("spec-orientation").textContent =
    painting.orientation === "portrait" ? "Portrait (Vertical)" : "Landscape (Horizontal)";
  document.getElementById("spec-theme").textContent = painting.category;

  const paletteEl = document.getElementById("spec-palette");
  paletteEl.innerHTML = "";
  painting.palette.forEach((hex) => {
    const dot = document.createElement("span");
    dot.className = "swatch";
    dot.style.backgroundColor = hex;
    dot.title = hex;
    dot.setAttribute("aria-label", `Color swatch ${hex}`);
    paletteEl.appendChild(dot);
  });

  // WhatsApp Contact Me link pre-filled with this painting's details
  const waMessage = `Hello! I am interested in Plate ${padNumber(painting.number)}: "${painting.title}" from Kittu's Art Gallery.`;
  const waUrl = `https://wa.me/918867298914?text=${encodeURIComponent(waMessage)}`;
  const detailWaBtn = document.getElementById("detail-whatsapp-btn");
  if (detailWaBtn) detailWaBtn.href = waUrl;
  const fabWaBtn = document.getElementById("fab-whatsapp-btn");
  if (fabWaBtn) fabWaBtn.href = waUrl;

  // Prev / Next links
  const prevLink = document.getElementById("prev-link");
  prevLink.href = `painting.html?id=${encodeURIComponent(prevPainting.id)}`;
  document.getElementById("prev-thumb").src = prevPainting.thumb;
  document.getElementById("prev-thumb").alt = prevPainting.title;
  document.getElementById("prev-title").textContent = prevPainting.title;

  const nextLink = document.getElementById("next-link");
  nextLink.href = `painting.html?id=${encodeURIComponent(nextPainting.id)}`;
  document.getElementById("next-thumb").src = nextPainting.thumb;
  document.getElementById("next-thumb").alt = nextPainting.title;
  document.getElementById("next-title").textContent = nextPainting.title;

  // Lightbox zoom
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const openBtn = document.getElementById("open-lightbox");
  const closeBtn = document.getElementById("close-lightbox");

  function openLightbox() {
    lightboxImg.src = painting.full;
    lightboxImg.alt = painting.title;
    lightboxCaption.textContent = `Plate ${padNumber(painting.number)} — ${painting.title}`;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    openBtn.focus();
  }

  openBtn.addEventListener("click", openLightbox);
  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation: Escape closes lightbox, Left/Right moves between paintings
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    } else if (!lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") {
        window.location.href = prevLink.href;
      } else if (e.key === "ArrowRight") {
        window.location.href = nextLink.href;
      }
    }
  });
})();
