// Hamburger menu toggle
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("toggle");
});

// Close menu when clicking on any link (for mobile)
document.querySelectorAll("nav ul li a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("active");
    menuBtn.classList.remove("toggle");
  })
);
