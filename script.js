function login() {
  let user = document.getElementById("username").value;

  if (user === "") {
    alert("Please enter username");
    return;
  }

  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("dashboardPage").classList.remove("hidden");
}

function goToJourney() {
  document.getElementById("dashboardPage").classList.add("hidden");
  document.getElementById("journeyPage").classList.remove("hidden");
}

function calculate() {
  let weight = document.getElementById("weight").value;
  let hours = document.getElementById("hours").value;

  if (weight === "" || hours === "") {
    alert("Please enter all values");
    return;
  }

  // Simple water calculation
  let water = (weight * 0.03) + (hours * 0.5);

  document.getElementById("waterResult").innerText =
    "You should drink " + water.toFixed(2) + " litres of water per day";

  // Motivational quotes
  let quotes = [
    "Push yourself, because no one else will.",
    "Small steps lead to big results.",
    "Your health is your real wealth.",
    "Consistency beats motivation.",
    "Every day is a new opportunity."
  ];

  let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("motivation").innerText = randomQuote;
}