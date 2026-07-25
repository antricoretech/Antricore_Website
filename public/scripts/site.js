document.documentElement.classList.add("js");

const header = document.querySelector("[data-site-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navLinks = document.querySelector("[data-nav-links]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktopQuery = window.matchMedia("(min-width: 1001px)");
const backgroundElements = [
  document.querySelector("main"),
  document.querySelector("footer"),
  document.querySelector(".nav .brand"),
  document.querySelector(".nav-cta"),
].filter(Boolean);

const setBackgroundInert = (isInert) => {
  backgroundElements.forEach((element) => {
    element.inert = isInert;
  });
};

const getMenuFocusables = () => {
  if (!menuButton || !navLinks) return [];
  return [...navLinks.querySelectorAll("a[href]"), menuButton].filter(
    (element) => !element.hasAttribute("disabled"),
  );
};

const closeMenu = ({ restoreFocus = false } = {}) => {
  if (!menuButton || !navLinks) return;
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
  setBackgroundInert(false);
  if (restoreFocus) menuButton.focus();
};

const openMenu = () => {
  if (!menuButton || !navLinks) return;
  navLinks.classList.add("open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close menu");
  document.body.classList.add("menu-open");
  setBackgroundInert(true);
  navLinks.querySelector("a")?.focus();
};

window.addEventListener(
  "scroll",
  () => header?.classList.toggle("scrolled", window.scrollY > 20),
  { passive: true },
);

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  if (isOpen) closeMenu({ restoreFocus: true });
  else openMenu();
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  const isOpen = menuButton?.getAttribute("aria-expanded") === "true";

  if (event.key === "Escape" && isOpen) {
    closeMenu({ restoreFocus: true });
  }

  if (event.key === "Tab" && isOpen) {
    const focusables = getMenuFocusables();
    const first = focusables[0];
    const last = focusables.at(-1);

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
});

document.addEventListener("pointerdown", (event) => {
  if (
    menuButton?.getAttribute("aria-expanded") === "true" &&
    event.target instanceof Node &&
    !navLinks?.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeMenu();
  }
});

desktopQuery.addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const observer =
  "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      )
    : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (observer) observer.observe(element);
  else element.classList.add("visible");
});

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const glow = document.querySelector(".cursor-glow");
if (glow && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
  window.addEventListener(
    "pointermove",
    (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    },
    { passive: true },
  );
}
