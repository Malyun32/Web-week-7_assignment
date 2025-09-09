// 🎯 Part 2: Functions, Scope, Parameters, and Return Values

// Function with parameter & return value
function doubleNumber(num) {
  return num * 2;
}
console.log("Double of 5 is:", doubleNumber(5));

// Global variable
let globalMessage = "Hello from Global Scope";

// Local scope demonstration
function showMessage() {
  let localMessage = "Hello from Local Scope";
  console.log(globalMessage); // accessible
  console.log(localMessage);  // only inside function
}
showMessage();

// 🎬 Part 3: JavaScript + CSS Animation Triggers

const box = document.querySelector(".box");
const animateBtn = document.getElementById("animateBtn");

// Animate the box when button clicked
animateBtn.addEventListener("click", () => {
  box.classList.add("animate");
  setTimeout(() => box.classList.remove("animate"), 1000);
});

// Modal toggling
const modal = document.getElementById("modal");
const toggleModal = document.getElementById("toggleModal");
const closeModal = document.getElementById("closeModal");

toggleModal.addEventListener("click", () => {
  modal.style.display = "flex";
});
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});
