// CCT360 Lab7-8: Campus Cafe page (index.html).
// AI use: I used an AI assistant to help draft the code for Parts A to C,
// following the Week 10 and 11 walkthroughs, and to test the pages in the
// browser for console errors. I read through every line and can explain
// how each part works.

// PART B: CHANGE THE PAGE

// Set the page heading.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe: Today's Menu";

// Elements for the welcome note.
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Hide note button: show or hide the welcome note.
noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");
  const isHidden = note.classList.contains("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// The <html> element holds the theme, and the button switches it.
const root = document.documentElement;
const themeBtn = document.querySelector("#themeBtn");

// Dark mode button: switch the page between light and dark themes.
themeBtn.addEventListener("click", function () {
  const isDark = root.getAttribute("data-bs-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  root.setAttribute("data-bs-theme", newTheme);
  themeBtn.textContent = newTheme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(newTheme === "dark"));
});

// PART C: CARDS FROM THE ARRAY

// Turn a price number into a short label for the card.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// Build the HTML for one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5 card-title">${item.title}</h2>
          <p class="mb-1">${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>
  `;
}

// Elements for the card list and the item count.
const tourList = document.querySelector("#tourList");
const count = document.querySelector("#count");

// Draw every item from the array into the list.
function renderCards(list) {
  tourList.innerHTML = list.map(cardHTML).join("");
  count.textContent = `Showing ${list.length} items`;
}

renderCards(items);

// Shows how many items are saved.
const savedCount = document.querySelector("#savedCount");

// Save buttons: one listener on the list handles every card.
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }

  button.classList.toggle("is-saved");
  const isSaved = button.classList.contains("is-saved");
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));

  savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
});
