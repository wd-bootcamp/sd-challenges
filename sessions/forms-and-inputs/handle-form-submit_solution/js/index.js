console.clear();

const form = document.querySelector('[data-js="form"]');

// --v-- write your code here --v--
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formElements = event.target.elements;

  console.log(formElements.firstName.value);
  console.log(formElements.lastName.value);

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);

  console.log(data);

  // bonus
  console.log(
    `The age-badness-sum of ${data.firstName} is ${
      Number(data.age) + Number(data.badness)
    }`
  );

  event.target.reset();
  formElements.firstName.focus();
});
// --^-- write your code here --^--
