// Lab 7 & 8: Campus Cafe page (index.html).
// AI use: I used an AI assistant to help write and check this code.
// I read through every line and can explain how each part works.

// PART B: CHANGE THE PAGE

// Set the page heading.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe: Today's Menu";

// Hide note button: show or hide the welcome note.
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");
  const isHidden = note.classList.contains("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Dark mode button: switch the page between light and dark themes.
const html = document.documentElement;
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function () {
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-bs-theme", newTheme);
  themeBtn.textContent = newTheme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(newTheme === "dark"));
});
