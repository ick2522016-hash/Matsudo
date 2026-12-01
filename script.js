const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "メニューを開く" : "メニューを閉じる");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "メニューを開く");
      siteNav.classList.remove("is-open");
    }
  });
}

const ramenImages = [
  ...document.querySelectorAll(".ramen-photo-image"),
];

const marukiVisual = document.querySelector(".maruki-visual");
if (marukiVisual) {
  marukiVisual.removeAttribute("aria-hidden");
  const marukiImage = document.createElement("img");
  marukiImage.className = "ramen-photo-image";
  marukiImage.src = "https://tblg.k-img.com/restaurant/images/Rvw/297444/297444132.jpg";
  marukiImage.alt = "中華そば まるきのラーメン";
  marukiImage.loading = "lazy";
  marukiImage.decoding = "async";
  marukiVisual.prepend(marukiImage);
  ramenImages.push(marukiImage);
}

ramenImages.forEach((image) => {
  Object.assign(image.style, {
    position: "absolute",
    inset: "0",
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
  });
});
