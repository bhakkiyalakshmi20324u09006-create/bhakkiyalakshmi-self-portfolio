// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.style.display === "block";
  navLinks.style.display = open ? "none" : "block";
});

// Theme toggle (dark ↔ light) with localStorage
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") document.body.classList.add("light");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const mode = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("theme", mode);
});

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Simple form validation + fake submit
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

function showError(input, message) {
  input.parentElement.querySelector(".error").textContent = message || "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  const name = form.name;
  const email = form.email;
  const message = form.message;

  // Clear previous errors
  [name, email, message].forEach(i => showError(i, ""));

  if (!name.value.trim()) { showError(name, "Name is required."); valid = false; }
  if (!email.value.match(/^\S+@\S+\.\S+$/)) { showError(email, "Enter a valid email."); valid = false; }
  if (message.value.trim().length < 10) { showError(message, "Message should be at least 10 characters."); valid = false; }

  if (!valid) { status.textContent = ""; return; }

  // Simulate sending
  status.textContent = "Sending…";
  setTimeout(() => {
    status.textContent = "Thanks! Your message has been sent (demo).";
    form.reset();
  }, 800);
});

// Smooth scroll for in-page links (nice UX)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.innerWidth < 720) navLinks.style.display = "none";
    }
  });
});
