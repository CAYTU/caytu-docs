/**
 * Click a screenshot to open it full screen. Click, Escape or scroll to close.
 * No dependency: one delegated listener, attached once for the whole site.
 */

const SELECTOR = ".markdown img, .shot img, .cy-shot img";

let overlay: HTMLDivElement | null = null;

function close(): void {
  if (!overlay) {
    return;
  }
  overlay.classList.remove("is-open");
  const node = overlay;
  overlay = null;
  window.setTimeout(() => node.remove(), 180);
  document.body.style.overflow = "";
}

function open(img: HTMLImageElement): void {
  close();

  const node = document.createElement("div");
  node.className = "cy-zoom";
  node.setAttribute("role", "dialog");
  node.setAttribute("aria-label", img.alt || "Screenshot");

  const full = document.createElement("img");
  full.src = img.currentSrc || img.src;
  full.alt = img.alt;
  node.appendChild(full);

  const hint = document.createElement("span");
  hint.className = "cy-zoom__hint";
  hint.textContent =
    document.documentElement.lang === "fr" ? "Cliquez n'importe où pour fermer" : "Click anywhere to close";
  node.appendChild(hint);

  node.addEventListener("click", close);
  document.body.appendChild(node);
  document.body.style.overflow = "hidden";

  overlay = node;
  window.requestAnimationFrame(() => node.classList.add("is-open"));
}

export function onRouteDidUpdate(): void {
  if (typeof document === "undefined") {
    return;
  }

  close();

  const w = window as Window & { __cyZoomReady?: boolean };
  if (w.__cyZoomReady) {
    return;
  }
  w.__cyZoomReady = true;

  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (!target || !(target instanceof HTMLImageElement)) {
      return;
    }
    if (target.closest(".cy-zoom") || target.closest("a, button, dialog")) {
      return;
    }
    if (!target.matches(SELECTOR)) {
      return;
    }
    event.preventDefault();
    open(target);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close();
    }
  });

  window.addEventListener("scroll", () => close(), { passive: true });
}
