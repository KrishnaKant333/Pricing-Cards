var buttons = {
  monthly: document.getElementById("monthly"),
  yearly: document.getElementById("yearly"),
};

var prices = document.querySelectorAll(".price");
var units = document.querySelectorAll(".unit");

function setPeriod(period) {
  prices.forEach(function (price) {
    price.textContent = price.dataset[period];
  });

  units.forEach(function (unit) {
    unit.textContent =
      period === "monthly" ? "per month" : "per year";
  });

  Object.keys(buttons).forEach(function (key) {
    var isActive = key === period;
    buttons[key].setAttribute("aria-pressed", String(isActive));
    buttons[key].classList.toggle("active", isActive);
  });
}

buttons.monthly.addEventListener("click", function () {
  setPeriod("monthly");
});

buttons.yearly.addEventListener("click", function () {
  setPeriod("yearly");
});

setPeriod("monthly");
