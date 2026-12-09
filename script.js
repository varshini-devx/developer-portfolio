
// ==========================================
// VARSHINI'S PORTFOLIO — ANIMATIONS
// ==========================================

// Enable JavaScript animations
document.documentElement.classList.add("js");

// Select portfolio sections to animate
const animatedElements = document.querySelectorAll(`
  .hero-copy,
  .hero-art,
  .section-heading,
  .about-note,
  .about-copy,
  .skill-card,
  .project,
  .statement-inner,
  .contact-left,
  .contact-right
`);

// Add reveal class automatically
animatedElements.forEach((element) => {
  element.classList.add("reveal");
});

// Scroll reveal animation
if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.10
    }
  );

  animatedElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  animatedElements.forEach((element) => {
    element.classList.add("is-visible");
  });

}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {

  menuButton.addEventListener("click", () => {

    const isOpen =
      menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    navigation.classList.toggle("is-open", !isOpen);

  });

  navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      menuButton.setAttribute("aria-expanded", "false");

      navigation.classList.remove("is-open");

    });

  });

}

// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
