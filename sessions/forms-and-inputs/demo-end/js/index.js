console.clear();

// Part 1: one input field

const nameInput = document.querySelector('[data-js="name"]');
const greeting = document.querySelector('[data-js="greeting"]');

nameInput.addEventListener("input", () => {
  greeting.textContent = `Hello, ${nameInput.value}!`;
});

// Part 2: the form

const form = document.querySelector('[data-js="form"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formElements = event.target.elements;

  console.log(formElements.name.value);
  console.log(formElements.email.value);

  // all values at once
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);

  console.log(data);
});
