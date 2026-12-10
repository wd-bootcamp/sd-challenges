# Forms and Inputs: Handle Form Submit (Solution)

Use JavaScript to react to the form submission.

## Tasks

- [ ] Add a `submit` event listener to the form and prevent the default behavior of the form submission.
- [ ] Read the **first name** and the **last name** with `event.target.elements` and log them to the console.
- [ ] Log **all** form data as an object to the console (hint: `FormData` and `Object.fromEntries()`).
- [ ] Make sure the form is reset and the first name input is focused after the submission (hint: look at the reference section of the handout).

> 💡 You only have to touch the [`js/index.js`](./js/index.js) file.

<br>

## Bonus: Calculate and log the age-badness-sum 🤷‍♀️

The formula is: `age + badness`

Log to the console _(replace the values between the quotes)_:

> The age-badness-sum of "firstName" is "age-badness-sum"

## Development

To run project commands locally, you need to install the dependencies using `npm i` first.

You can then use the following command:

- `npm run lint` to run the linter

Use the Live Preview Extension for Visual Studio Code to view this project in the browser.  
Select the HTML file you want to view, press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>P</kbd>, search for `Live Preview: Show Preview` and confirm with <kbd>Enter</kbd>.
