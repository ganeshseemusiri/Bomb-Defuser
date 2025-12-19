let timerElement = document.getElementById("timer");
let defuserElement = document.getElementById("defuser");

let countdown = 10;

let intervalId = setInterval(function () {
  countdown = countdown - 1;
  timerElement.textContent = countdown;

  if (countdown === 0) {
    clearInterval(intervalId);
    timerElement.textContent = "BOOM";
  }
}, 1000);

defuserElement.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && defuserElement.value === "defuse") {
    clearInterval(intervalId);
    timerElement.textContent = "You did it!";
  }
});
