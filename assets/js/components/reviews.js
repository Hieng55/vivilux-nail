export function initReviews() {
  const track = document.querySelector(".review-track");
  if (!track) return;
  const dots = document.querySelector(".review-dots");
  let count = 0;
  const offset = () =>
    track.children[count]?.getBoundingClientRect().left -
    track.firstElementChild.getBoundingClientRect().left;
  const current = () => Math.round(track.scrollLeft / offset());
  function show(page) {
    const total = dots.childElementCount;
    track.scrollTo({ left: ((page + total) % total) * offset() });
  }
  function sync() {
    const page = current();
    [...dots.children].forEach((dot, i) =>
      dot.setAttribute("aria-current", String(i === page)),
    );
  }
  document
    .querySelectorAll(".review-controls [data-step]")
    .forEach((button) => {
      button.addEventListener("click", () =>
        show(current() + Number(button.dataset.step)),
      );
    });
  function layout() {
    const size = Number(getComputedStyle(track).getPropertyValue("--count"));
    if (size === count) return;
    count = size;
    dots.replaceChildren();
    for (let i = 0; i < track.childElementCount / count; i++) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Show reviews, page " + (i + 1));
      button.addEventListener("click", () => show(i));
      dots.append(button);
    }
    sync();
  }
  layout();
  new ResizeObserver(layout).observe(track);
  track.addEventListener("scroll", sync);
}
