// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables - greet the visitor with a template string.
const myName = "Daphne";
const myCity = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);

// Task 2: Function and if - return a ticket type based on age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array - count the places, show the last one, then list them all.
const places = ["Library", "Gym", "Student Centre", "Campus Cafe", "Art Gallery"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Objects - list each menu item with its price.
const menu = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Veggie Wrap", category: "Meals", price: 9 },
  { title: "Iced Tea", category: "Drinks", price: 2 }
];

for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop - add up the price of every item.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}

show(`Total price: $${totalPrice(menu)}`);
