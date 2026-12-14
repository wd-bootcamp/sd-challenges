console.clear();

const messageInput = document.querySelector('[data-js="message"]');
const counter = document.querySelector('[data-js="counter"]');

const maxLength = 80;

// --v-- write your code here --v--
messageInput.addEventListener("input", () => {
  const charactersLeft = maxLength - messageInput.value.length;

  counter.textContent = `${messageInput.value.length} / ${maxLength} characters`;

  if (charactersLeft < 10) {
    counter.classList.add("counter--warning");
  } else {
    counter.classList.remove("counter--warning");
  }
});
// --^-- write your code here --^--
