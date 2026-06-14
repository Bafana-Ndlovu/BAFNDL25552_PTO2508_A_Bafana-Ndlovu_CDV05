//Portfolio interactivity

// Grab the elements we need.
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav__link");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-toggle__icon");
const sections = document.querySelectorAll("section[id]");

  //1. Mobile menu — open / close

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("show");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a link is clicked (handy on mobile)
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

//2. Dark / light theme toggle
// Apply a saved preference on load (falls back to dark)
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeIcon.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeIcon.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

//3. Highlight the nav link for the section in view
function highlightActiveLink() {
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const top = section.offsetTop - 100; // offset for sticky header
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav__link[href="#${id}"]`);
    if (!link) return;

    if (scrollY >= top && scrollY < top + height) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", highlightActiveLink);

//4. Auto-update the year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
