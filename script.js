// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav scroll state + mobile toggle
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 12);
});

toggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll(".nav__links a").forEach((a) =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);

// Copy email
const copyBtn = document.getElementById("copyEmail");
const copyText = document.getElementById("copyEmailText");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyText.textContent = "Copied ✓";
  } catch {
    copyText.textContent = email;
  }
  setTimeout(() => (copyText.textContent = "Copy email"), 1800);
});

// Scroll reveal
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
  io.observe(el);
});
