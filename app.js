// app.js
// Each price in index.html keeps both values in data attributes:
// data-monthly="799" data-yearly="7670"
// so no price number is repeated in this script.
var monthlyBtn = document.getElementById("monthly");
var yearlyBtn = document.getElementById("yearly");
var buttons = [monthlyBtn, yearlyBtn];
var prices = document.querySelectorAll(".price");
var units = document.querySelectorAll(".unit");

// period is either "monthly" or "yearly" (the same words as the button ids)
function setPeriod(period) {
  prices.forEach(function (p) {
    p.textContent = Number(p.dataset[period]).toLocaleString("en-IN");
  });

  units.forEach(function (u) {
    u.textContent = period === "monthly" ? "per month" : "per year";
  });

  buttons.forEach(function (b) {
    var isActive = b.id === period;
    b.setAttribute("aria-pressed", String(isActive));
    b.classList.toggle("active", isActive);
  });
}

monthlyBtn.addEventListener("click", function () { setPeriod("monthly"); });
yearlyBtn.addEventListener("click", function () { setPeriod("yearly"); });

setPeriod("monthly");
