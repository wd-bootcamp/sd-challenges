# Forms and Inputs: Character Counter (Solution)

Under the text field there is a counter that always shows `0 / 80 characters`. Make it work.

## Tasks

- [ ] Listen to the `input` event of the text field (`messageInput`).
- [ ] Update the text of the counter with every keystroke so it shows how many characters have been typed, e.g. `12 / 80 characters`. Use a template literal.

Hint: The length of a string is available with `.length`. The value of the text field is available with `.value`.

## Bonus: Warning

- [ ] When fewer than 10 characters are left, add the class `counter--warning` to the counter. Remove it again when there are 10 or more characters left (the class already exists in the CSS).

## Notes

- You only have to touch the [`js/index.js`](./js/index.js) file.

## Development

To run project commands locally, you need to install the dependencies using `npm i` first.

You can then use the following command:

- `npm run lint` to run the linter

Use the Live Preview Extension for Visual Studio Code to view this project in the browser.  
Select the HTML file you want to view, press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>P</kbd>, search for `Live Preview: Show Preview` and confirm with <kbd>Enter</kbd>.
