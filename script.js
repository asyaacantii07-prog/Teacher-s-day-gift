
const bear = document.getElementById("bear");
const button = document.getElementById("openButton");
const letter = document.getElementById("letter");
const instruction = document.getElementById("instruction");

bear.addEventListener("click", function() {

  bear.classList.add("zoomed");

  instruction.textContent =
    "A little surprise is waiting!";

  setTimeout(function() {
    button.classList.remove("hidden");
  }, 1200);

});

button.addEventListener("click", function() {

  letter.classList.remove("hidden");

  button.textContent = "Your letter is open ♡";
  button.disabled = true;

});
