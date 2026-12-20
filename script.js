// Get the required HTML elements using the DOM.
const greeting = document.getElementById("greeting");
const usernameInput = document.getElementById("username");
const greetButton = document.getElementById("greetButton");
const message = document.getElementById("message");
const colorBoxes = document.querySelectorAll(".color-box");

// Change the heading when the user clicks the Greet Me button.
greetButton.addEventListener("click", function () {
  const name = usernameInput.value.trim();

  if (name === "") {
    message.textContent = "Please enter your name first.";
    usernameInput.focus();
    return;
  }

  greeting.textContent = `Hello, ${name}!`;
  message.textContent = "";
});

// Also allow the Enter key to submit the greeting.
usernameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    greetButton.click();
  }
});

// Fill each box with the colour written inside it when clicked.
colorBoxes.forEach(function (box) {
  box.addEventListener("click", function () {
    const selectedColor = box.dataset.color;
    box.style.backgroundColor = selectedColor;
    box.classList.add("filled");
  });
});
