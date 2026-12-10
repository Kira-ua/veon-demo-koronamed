// Small progressive enhancements: mobile menu, directions accordion, active nav item, mobile action bar, form guard.
// Content and links work without this script.

const desktopNav = window.matchMedia("(min-width: 1180px)");
const desktopGrid = window.matchMedia("(min-width: 1024px)");

/* ---------- Mobile menu ---------- */
const burger = document.querySelector<HTMLButtonElement>(".header__burger");
const menu = document.getElementById("menu");
if (burger && menu) {
  const setOpen = (open: boolean, restoreFocus = true) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрити меню" : "Меню");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) menu.querySelector<HTMLElement>("a, [tabindex]")?.focus();
    else if (restoreFocus) burger.focus();
  };
  burger.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a[href^='#']")) setOpen(false, false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) setOpen(false);
  });
  desktopNav.addEventListener("change", (e) => { if (e.matches && !menu.hidden) setOpen(false, false); });
}

/* ---------- Directions accordion (phones and tablets) ---------- */
const groups = document.querySelectorAll<HTMLElement>("[data-group]");
const syncAccordion = () => {
  groups.forEach((g) => {
    const btn = g.querySelector<HTMLButtonElement>(".dir-toggle");
    if (!btn) return;
    if (desktopGrid.matches) {
      btn.removeAttribute("aria-expanded");
      btn.tabIndex = -1;
    } else {
      btn.setAttribute("aria-expanded", g.dataset.open === "true" ? "true" : "false");
      btn.removeAttribute("tabindex");
    }
  });
};
groups.forEach((g) => {
  g.querySelector<HTMLButtonElement>(".dir-toggle")?.addEventListener("click", () => {
    if (desktopGrid.matches) return;
    g.dataset.open = g.dataset.open === "true" ? "false" : "true";
    syncAccordion();
  });
});
syncAccordion();
desktopGrid.addEventListener("change", syncAccordion);
// Links to a group (#g-diagnostics from the first screen) open that group on phones
const openFromHash = () => {
  const g = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  if (g?.hasAttribute("data-group") && g.dataset.open !== "true") { g.dataset.open = "true"; syncAccordion(); }
};
document.querySelectorAll<HTMLAnchorElement>("a[href^='#g-']").forEach((a) => {
  a.addEventListener("click", () => {
    const g = document.getElementById(a.hash.slice(1));
    if (g && g.dataset.open !== "true") { g.dataset.open = "true"; syncAccordion(); }
  });
});
window.addEventListener("hashchange", openFromHash);
openFromHash();

/* ---------- Active nav item while scrolling ---------- */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
const byId = new Map(navLinks.map((a) => [a.hash.slice(1), a]));
if ("IntersectionObserver" in window && navLinks.length) {
  const visible = new Set<string>();
  const order = Array.from(byId.keys());
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) visible.add(e.target.id); else visible.delete(e.target.id);
    }
    const current = order.find((id) => visible.has(id));
    navLinks.forEach((a) => {
      const on = a.hash.slice(1) === current;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  order.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

/* ---------- Mobile action bar hides while contacts are on screen ---------- */
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const contacts = document.getElementById("contacts");
if (bar && contacts && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    const hide = e.isIntersecting;
    bar.classList.toggle("is-hidden", hide);
    bar.toggleAttribute("inert", hide);
  }, { threshold: 0.15 }).observe(contacts);
}

/* ---------- The request form is a preview: it never sends ---------- */
document.querySelectorAll<HTMLFormElement>("form.request").forEach((f) => {
  f.addEventListener("submit", (e) => e.preventDefault());
});
