const dialog = document.querySelector("#project-dialog");
document.querySelector("[data-project]").addEventListener("click", () => dialog.showModal());
document.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav-links");
menu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(isOpen));
});
const links = [...nav.querySelectorAll('a[href^="#"]')];
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      links.forEach(link => link.classList.toggle("active", link.hash === "#" + entry.target.id));
    }
  }
}, { rootMargin: "-20% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
