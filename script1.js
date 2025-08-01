const quotes = [
  "Believe you can and you're halfway there.",
  "Success is not in what you have, but who you are.",
  "Every moment is a fresh beginning.",
  "Your limitation—it’s only your imagination.",
  "Push yourself, because no one else is going to do it for you."
];

document.getElementById("newQuote").addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent = quotes[randomIndex];
});
