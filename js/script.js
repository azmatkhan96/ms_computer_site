document.querySelectorAll(".scroll-link").forEach((link) => {
  link.addEventListener("click", function () {
    const target = document.getElementById(this.dataset.target);

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".scroll-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.dataset.target === current) {
      link.classList.add("active");
    }
  });
});
