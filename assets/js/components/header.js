import { on, select, setExpanded } from "../common.js";

const MENU_ICON = "M4 6h16M4 12h16M4 18h16";
const CLOSE_ICON = "M5 5l14 14M19 5L5 19";

export function initHeader(root = document) {
  const menuButton = select(".menu-toggle", root);
  const menuIcon = select("#menu-icon", root);
  const navigation = select(".main-nav", root);

  if (!menuButton || !menuIcon || !navigation) return;

  const setMenuState = (open) => {
    setExpanded(menuButton, open);
    menuButton.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
    navigation.classList.toggle("open", open);
    menuIcon.setAttribute("d", open ? CLOSE_ICON : MENU_ICON);
  };

  on(menuButton, "click", () => {
    setMenuState(menuButton.getAttribute("aria-expanded") !== "true");
  });

  on(navigation, "click", (event) => {
    if (event.target.closest("a")) setMenuState(false);
  });

  on(window, "resize", () => {
    if (window.innerWidth > 900) setMenuState(false);
  });

  on(document, "keydown", (event) => {
    if (event.key === "Escape") setMenuState(false);
  });
}
