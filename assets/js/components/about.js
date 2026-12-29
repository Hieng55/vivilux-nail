import { select } from "../common.js";

const BUSINESS_TIME_ZONE = "America/New_York";
const SCHEDULE = Array.from({ length: 7 }, (_, day) =>
  day ? [570, 1140] : [600, 1050],
);

const DAY_INDEX = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function initAbout(root = document) {
  if (select("[data-open-status]", root)) {
    updateHours(root);
    setInterval(() => updateHours(root), 60000);
  }
  const section = select(".about", root);
  if (!section) return;

  const video = select(".about__video", section);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const syncVideoMotion = () => {
    if (!video) return;

    if (reducedMotion.matches) {
      video.pause();
      video.currentTime = 0;
      return;
    }

    video.play().catch(() => {
      // The poster remains visible when a browser blocks autoplay.
    });
  };

  syncVideoMotion();
  reducedMotion.addEventListener?.("change", syncVideoMotion);
}

function updateHours(root) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  const day = DAY_INDEX[values.weekday];
  const minutes = Number(values.hour) * 60 + Number(values.minute);
  const hours = SCHEDULE[day];
  const isOpen = Boolean(hours && minutes >= hours[0] && minutes < hours[1]);

  for (const row of root.querySelectorAll(".hours-list [data-day]")) {
    row.classList.toggle("is-today", Number(row.dataset.day) === day);
  }
  for (const status of root.querySelectorAll("[data-open-status]")) {
    status.textContent = isOpen ? "Open now" : "Closed now";
    status.classList.toggle("is-open", isOpen);
  }
}
