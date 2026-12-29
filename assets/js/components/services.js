export function initServices() {
  const grid = document.querySelector("[data-services-grid]");
  if (!grid) return;
  const buttons = document.querySelectorAll("[data-service-filter]");
  const cards = grid.querySelectorAll("[data-service-category]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const category = button.dataset.serviceFilter;
      for (const item of buttons) {
        item.classList.toggle("is-active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      }
      for (const card of cards) {
        card.hidden =
          category !== "all" && card.dataset.serviceCategory !== category;
      }
      for (const column of grid.querySelectorAll(".menu-column")) {
        column.hidden = !column.querySelector("article:not([hidden])");
      }
      grid.classList.toggle(
        "is-single",
        category !== "all" && category !== "9",
      );
    });
  }
  if (location.hash === "#food-drink")
    document.querySelector('[data-service-filter="9"]').click();
}
