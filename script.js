/* =========================================================
   EDIT HERE
   CONTACT.whatsapp : number with country code, digits only, e.g. "6281234567890"
                      (leave "" to use Telegram for the Chat button)
   projects         : title (shown on the card) + img (screenshot)
   ========================================================= */
const CONTACT = { whatsapp: "", telegram: "betarikodigital" };

const projects = [
  { title: "WordPress", img: "assets/project-1.png" },
  { title: "Web Design", img: "assets/project-2.png" },
  { title: "HTML / CSS", img: "assets/project-3.png" },
  { title: "WordPress", img: "assets/project-4.png" },
  { title: "JavaScript", img: "assets/project-5.png" },
  { title: "Web Design", img: "assets/project-6.png" },
];

document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const id = document.documentElement.lang === "id";
  const preview = id ? "Pratinjau" : "Preview";

  $("year").textContent = new Date().getFullYear();

  /* Chat button: WhatsApp if set, otherwise Telegram */
  document.querySelectorAll("[data-chat]").forEach((a) => {
    if (CONTACT.whatsapp) {
      const text = id
        ? "Halo Betariko, saya ingin berdiskusi tentang kebutuhan IT: "
        : "Hello Betariko, I'd like to discuss an IT project: ";
      a.href = "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(text);
    } else {
      a.href = "https://t.me/" + CONTACT.telegram;
    }
  });

  $("themeToggle").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.getAttribute("data-theme") !== "dark";
    root.setAttribute("data-theme", dark ? "dark" : "light");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });

  const lb = $("lightbox");
  $("lbClose").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

  $("projectGrid").innerHTML = projects
    .map(
      (p, i) => `<button class="thumb" type="button" data-preview="${i}" aria-label="${preview} ${esc(p.title)}">
        <img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy" />
        <span>${esc(p.title)}</span></button>`
    )
    .join("");
  $("projectGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-preview]");
    if (!b) return;
    const p = projects[Number(b.dataset.preview)];
    $("lbImg").src = p.img;
    $("lbImg").alt = p.title;
    $("lbCaption").textContent = p.title;
    lb.showModal();
  });

  const navLinks = [...document.querySelectorAll("[data-nav]")];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === en.target.id));
      }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((a) => { const s = $(a.dataset.nav); if (s) spy.observe(s); });
  }
});
