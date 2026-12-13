// Roxology site behavior — implements the pseudocode from site-plan.html
"use strict";

let activeTrigger = null; // the card that opened the lightbox, so focus returns to it

// Random hero photo for the home page
function showFeaturedPhoto() {
  const hero = document.querySelector("#featured-photo");
  if (!hero) return; // not on the home page
  const randomIndex = Math.floor(Math.random() * photos.length);
  const photo = photos[randomIndex];
  hero.innerHTML = `
    <figure>
      <img src="${photo.src}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}">
      <figcaption>${photo.title} — ${photo.description}</figcaption>
    </figure>`;
}

// Announce gallery changes to screen readers
function updateResultsCount(count) {
  const countElement = document.querySelector("#results-count");
  if (countElement) {
    const label = count === 1 ? "photo" : "photos";
    countElement.textContent = `Showing ${count} ${label}`;
  }
}

// Build the gallery grid for a given category
function renderGallery(photoList, category = "all") {
  const grid = document.querySelector("#gallery-grid");
  if (!grid) return; // not on the gallery page

  let display = photoList;
  if (category !== "all") {
    display = photoList.filter(photo => photo.category === category);
  }

  grid.innerHTML = "";

  if (display.length === 0) {
    grid.innerHTML = `<li class="empty-message">No photos in this category yet — check back soon!</li>`;
    updateResultsCount(0);
    return;
  }

  display.forEach(photo => {
    const item = document.createElement("li");
    const card = document.createElement("button");
    card.type = "button";
    card.className = "photo-card";
    card.setAttribute("aria-label", `View larger: ${photo.title}`);
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}" loading="lazy">
      <span class="card-title">${photo.title}</span>`;
    card.addEventListener("click", () => openLightbox(photo, card));
    item.appendChild(card);
    grid.appendChild(item);
  });

  updateResultsCount(display.length);
}

// Update filter button styling and re-render
function filterByCategory(category) {
  document.querySelectorAll(".filter-btn").forEach(button => {
    const isSelected = button.dataset.category === category;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", isSelected ? "true" : "false");
  });
  renderGallery(photos, category);
}

// Open the enlarged view for a photo
function openLightbox(photo, trigger) {
  const lightbox = document.querySelector("#lightbox");
  if (!lightbox) return;
  activeTrigger = trigger;
  lightbox.querySelector("#lightbox-img").src = photo.src;
  lightbox.querySelector("#lightbox-img").alt = photo.alt;
  lightbox.querySelector("#lightbox-title").textContent = photo.title;
  lightbox.querySelector("#lightbox-description").textContent = photo.description;
  lightbox.hidden = false;
  lightbox.querySelector(".lightbox-close").focus();
}

// Close the lightbox and return focus to the card that opened it
function closeLightbox() {
  const lightbox = document.querySelector("#lightbox");
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (activeTrigger) {
    activeTrigger.focus();
    activeTrigger = null;
  }
}

// Wire everything up when the page is ready
function initPage() {
  showFeaturedPhoto(); // no-op on the gallery page

  const grid = document.querySelector("#gallery-grid");
  if (grid) {
    document.querySelectorAll(".filter-btn").forEach(button => {
      button.addEventListener("click", () => filterByCategory(button.dataset.category));
    });
    renderGallery(photos, "all");
  }

  const lightbox = document.querySelector("#lightbox");
  if (lightbox) {
    lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  }

  // Keyboard support: Escape closes, Tab stays inside the lightbox while open
  document.addEventListener("keydown", event => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "Tab") {
      event.preventDefault(); // the close button is the only control inside
      lightbox.querySelector(".lightbox-close").focus();
    }
  });
}

document.addEventListener("DOMContentLoaded", initPage);