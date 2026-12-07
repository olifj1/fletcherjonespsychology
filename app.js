const header = document.getElementById("siteHeader");
const toggle = document.querySelector(".menu-toggle");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 18);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelectorAll(".year").forEach(el => { el.textContent = new Date().getFullYear(); });

// Mobile menu
function setMenu(open) {
  header.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && header.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
});
document.addEventListener("click", e => {
  if (header.classList.contains("menu-open") && !header.contains(e.target)) setMenu(false);
});

// Gentle reveal on scroll. Content is only hidden once this script is running,
// and everything is shown after a short delay whatever happens, so a page can never stay half-blank.
const reveals = document.querySelectorAll(".reveal");
const showAll = () => reveals.forEach(el => el.classList.add("in"));
document.documentElement.classList.add("reveal-on");
setTimeout(showAll, 2500);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  reveals.forEach(el => io.observe(el));
} else {
  showAll();
}

// Clean up the old offline/app service worker for anyone who visited before it was removed.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister()));
}
