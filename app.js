const filterButtons = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll(".template-card")];
const search = document.querySelector("#template-search");
const count = document.querySelector("#visible-count");
const empty = document.querySelector("#empty-state");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
let activeFilter = "all";

function updateLibrary() {
  const query = (search?.value || "").trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchMatch = !query || (card.dataset.title + " " + card.textContent).toLowerCase().includes(query);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible += 1;
  });
  if (count) count.textContent = String(visible).padStart(2, "0");
  if (empty) empty.hidden = visible !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    updateLibrary();
  });
});
search?.addEventListener("input", updateLibrary);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
    event.preventDefault();
    search?.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    updateLibrary();
    search.blur();
  }
});
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
updateLibrary();