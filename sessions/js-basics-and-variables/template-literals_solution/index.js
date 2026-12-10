console.clear();

const customerName = "Alex";
const city = "Berlin";
const item = "notebook";
const pricePerItem = 4.5;
const quantity = 3;
const deliveryDays = 2;

/*
1. Log a greeting with a template literal. The output should be:
	Hello Alex, welcome to Berlin!
	Use the variables above, don't write the name or the city into the string directly.
*/

// --v-- write your code here --v--
console.log(`Hello ${customerName}, welcome to ${city}!`);
// --^-- write your code here --^--

/*
2. Log the order. You can put calculations into `${}`, too. The output should be:
	Alex ordered 3 notebook(s) for 13.5 €.
*/

// --v-- write your code here --v--
console.log(
  `${customerName} ordered ${quantity} ${item}(s) for ${pricePerItem * quantity} €.`
);
// --^-- write your code here --^--

/*
3. The following message is built with `+`. Rewrite it with a template literal. The output must stay the same.
*/

const oldMessage =
	"Dear " + customerName + ", your " + item + " will arrive in " + city + " in " + deliveryDays + " days.";
console.log(oldMessage);

// --v-- write your code here --v--
const newMessage = `Dear ${customerName}, your ${item} will arrive in ${city} in ${deliveryDays} days.`;
console.log(newMessage);
// --^-- write your code here --^--

/*
4. Bonus: Use a single template literal that spans multiple lines to log this receipt. The calculations belong into the template literal as well:

	Receipt for Alex
	3 x notebook: 13.5 €
	Thank you!
*/

// --v-- write your code here --v--
console.log(`Receipt for ${customerName}
${quantity} x ${item}: ${pricePerItem * quantity} €
Thank you!`);
// --^-- write your code here --^--
