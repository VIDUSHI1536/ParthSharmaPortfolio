// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal using IntersectionObserver
const reveals = document.querySelectorAll(".reveal");

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => io.observe(el));

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navlinks = document.getElementById("navlinks");

menuBtn.addEventListener("click", () => {
  navlinks.classList.toggle("open");
});

// Close menu on click
navlinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navlinks.classList.remove("open"));
});
