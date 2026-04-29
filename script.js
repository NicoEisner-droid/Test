const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const panels = [...document.querySelectorAll(".tab-panel")];
const tabLinks = [...document.querySelectorAll(".tab-link")];
const navLinks = [...document.querySelectorAll(".nav .tab-link")];

function showPanel(id, updateHash = true) {
  const next = panels.find((panel) => panel.id === id) || panels[0];

  panels.forEach((panel) => {
    const isActive = panel === next;
    panel.classList.toggle("active", isActive);
    panel.toggleAttribute("hidden", !isActive);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${next.id}`);
  });

  header.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");

  if (updateHash && window.location.hash !== `#${next.id}`) {
    history.pushState(null, "", `#${next.id}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href");
    if (!target?.startsWith("#")) return;

    const id = target.slice(1);
    if (!panels.some((panel) => panel.id === id)) return;

    event.preventDefault();
    showPanel(id);
  });
});

toggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("popstate", () => {
  showPanel(window.location.hash.slice(1) || "start", false);
});

showPanel(window.location.hash.slice(1) || "start", false);
