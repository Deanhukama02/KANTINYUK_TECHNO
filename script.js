// Kantin Yuk — konfigurasi tautan landing page
// Ganti LINK_FORM dengan URL Google Form milik kelompok.
const LINK_FIGMA = "https://www.figma.com/design/siBwFXRnPqyEi5Z8GEjx3e";
const LINK_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdv6S_qO-UptVMO9Q7h6dqplfe3o4MKOWLF8ZOdbDkj4AYCrA/viewform";

const links = {
  figma: LINK_FIGMA,
  form: LINK_FORM
};

document.querySelectorAll("[data-link]").forEach((anchor) => {
  const key = anchor.dataset.link;
  const url = links[key];

  if (typeof url === "string" && /^https?:\/\//i.test(url)) {
    anchor.href = url;
  } else {
    anchor.href = "#";
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      const label = key === "form" ? "Google Form" : "Figma";
      alert(`Tautan ${label} belum diatur. Buka file script.js, lalu isi URL ${label} yang benar.`);
    });
  }
});

// Navigasi mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka navigasi");
    });
  });
}

// Tutup menu jika pengguna menekan Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav && menuToggle) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
  }
});
