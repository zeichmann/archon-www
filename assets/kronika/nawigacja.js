// Shared site controls. The wiki uses its table of contents as the mobile menu.
const siteNavigation = (() => {
  const toggle = document.querySelector(".menu-toggle");
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  const locale = document.querySelector(".locale");
  const veil = document.querySelector(".veil");
  const background = document.querySelectorAll("main, .site-colophon");
  const compact = matchMedia("(max-width: 980px)");
  const openLabel = toggle.getAttribute("aria-label");
  const pl = document.documentElement.lang === "pl";
  const closeLabel = pl ? "Zamknij menu" : "Close menu";

  function setOpen(open, restoreFocus = false) {
    if (open === !veil.hidden) return;
    if (open) locale.open = false;
    toggle.setAttribute("aria-label", open ? closeLabel : openLabel);
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
    veil.hidden = !open;
    for (const element of background) element.inert = open;
    if (open) {
      panel.scrollTop = 0;
      panel.querySelector(".page-switch [aria-current]").focus({ preventScroll: true });
    } else if (restoreFocus) {
      toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener("click", () => setOpen(veil.hidden, true));
  veil.addEventListener("click", () => setOpen(false, true));
  compact.addEventListener("change", () => setOpen(false));
  window.addEventListener("pagehide", () => {
    locale.open = false;
    setOpen(false);
  });
  document.addEventListener("click", event => {
    if (!locale.contains(event.target) || event.target.closest(".language-control")) locale.open = false;
    if (!toggle.contains(event.target) && (!panel.contains(event.target) || event.target.closest("a"))) {
      setOpen(false);
    }
  });
  document.addEventListener("focusin", event => {
    if (!locale.contains(event.target)) locale.open = false;
    if (!panel.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (locale.open) {
        locale.open = false;
        locale.querySelector("summary").focus();
      } else {
        setOpen(false, true);
      }
    }
  });

  // Use catalogue IDs in both languages so a shared link always selects the same fighters.
  function duelUrl(unit, opponent) {
    const params = new URLSearchParams({side: unit.side, [unit.side]: unit.id});
    if (opponent) params.set(opponent.side, opponent.id);
    return (pl ? "twarza-w-twarz.html" : "face-to-face.html") + "?" + params;
  }

  return { close: () => setOpen(false), duelUrl };
})();
