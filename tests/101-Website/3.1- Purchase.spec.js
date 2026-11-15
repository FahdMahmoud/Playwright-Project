import{test,expect} from '@playwright/test';

// Import keyword is used to bring in modules, classes, or specific elements from another file or module in JavaScript.
import {URLs} from '../../Common/Urls';

// Load the variables from the .env file into process.env
// require('dotenv').config();
import dotenv from 'dotenv';
dotenv.config();

// Purchase flow using valid data in the payment screen

test('Purchase', async ({ page }) => {

   // Allow the complete test to run for a maximum of 90 seconds This controls the complete test:
  test.setTimeout(90000);

  // Open the Testing 101 website
  // await page.goto('https://www.testing101.net/');

  await page.goto(URLs.pageLinkHomePage);

  await page.waitForTimeout(2000);

// Locate and hover over the "Automation" link using its accessible role and exact name
// await page.getByRole('link', { name: 'Automation', exact: true }).hover();
await page.locator('#comp-jy5vlzj82label').hover();

await page.waitForTimeout(3000);

// Locate and click the "Shop" link using its accessible role and name
await page.getByRole('link', { name: 'Shop' }).click();

// Locate and click the "Sorting" link using its accessible role and name
await page.getByRole('link', { name: 'Sorting' }).click();

await page.waitForTimeout(3000);

// Locate the Americano product group
const americanoProduct = page.getByRole('group', {name: 'Americano gallery'});

// Retrieve the displayed price of one Americano item
const americanoPriceText = await page.getByRole('link', { name: 'Americano Price US$' }).textContent();

// Convert the item price text into a numeric value by removing currency symbols and other text
const americanoPrice = Number(americanoPriceText.replace(/[^0-9.]/g, ''));

// Locate the Americano quantity field
const productQuantityField = americanoProduct.locator('input');

// Click the Increment button to increase the quantity from 1 to 2
await americanoProduct.getByLabel('Increment').click();

await page.waitForTimeout(3000);

// Verify that the product quantity becomes 2 after clicking Increment
await expect(productQuantityField).toHaveValue('2');

// Retrieve the current product quantity
const productQuantity = await productQuantityField.inputValue();

// Display the current product quantity in the terminal after the 1st increment (Q=2)
console.log('Current selected item count after first increment:',productQuantity);

// Locate the Americano product group and click the "Add to Cart" button from the main menu
await americanoProduct.getByLabel('Add to Cart').click();

// Locate the Add one button in the side cart
const addOneButton = page.getByLabel('Add one');

// Verify that the Add one button is visible
await expect(addOneButton).toBeVisible();

// Click the Add one button in the cart side menu to increase the cart quantity from 2 to 3
await addOneButton.click();

// Locate the cart quantity field in the side cart
const cartQuantityField = page.getByRole('spinbutton', {
  name: 'Choose quantity'
});

// Verify that the quantity becomes 3
await expect(cartQuantityField).toHaveValue('3');

// Retrieve the selected cart quantity as text
const selectedQuantityText = await cartQuantityField.inputValue();

// Convert the selected cart quantity into a number
const selectedQuantity = Number(selectedQuantityText);

// Display the current product quantity in the terminal after the 2nd increment (Q=3)
console.log(
  'Current selected item count after second increment from cart side increment:',
  selectedQuantity
);

// Calculate the expected total price using the item price and selected quantity
const expectedCartTotalPrice = americanoPrice * selectedQuantity;

// Display the calculated expected cart total
console.log('Expected cart total price:',expectedCartTotalPrice.toFixed(2));

// Locate the displayed total price in the cart side menue
const totalItemsPriceLocator = page.getByRole('status').getByText('US$');

// Wait until the displayed cart total is recalculated to the expected value
await expect.poll(async () => {
  // Retrieve the latest displayed cart total
  const totalItemsPriceText =
    await totalItemsPriceLocator.textContent();

  // Convert the latest displayed cart total into a number
  return Number(
    totalItemsPriceText.replace(/[^0-9.]/g, '')
  );
  },
  {
    // Display a clear message if the cart total is incorrect
    message: `Expected cart total to become US$${expectedCartTotalPrice.toFixed(2)}`,
  // Allow up to 10 seconds for the cart total to update
    timeout: 10000
  }
).toBeCloseTo(expectedCartTotalPrice, 2);

// Retrieve the updated displayed cart total
const totalItemsPriceText =
  await totalItemsPriceLocator.textContent();

// Convert the updated displayed cart total into a number
const totalItemsPrice = Number(
  totalItemsPriceText.replace(/[^0-9.]/g, '')
);

// Display the actual updated cart total
console.log(
  'Displayed cart total price:',
  totalItemsPrice.toFixed(2)
);

// Assertion

// Verify that the displayed cart total equals the item price multiplied by the selected quantity checks precision to two decimal places
// Explicitly assert that the displayed cart total equals the expected total
expect(totalItemsPrice).toBeCloseTo(expectedCartTotalPrice, 2);

// Click the View Cart button to proceed to the cart page
await page.getByRole('button', { name: 'View Cart' }).click();

await page.waitForTimeout(2000);

// Assertion on the cart page that the total amount and quantity equal the values appear in the previous page

// Retrieve the Subtotal displayed on the cart page
const cartSubtotalText = await page
  .getByRole('definition')
  .filter({ hasText: 'US$' })
  .first()
  .textContent();

// Retrieve the Total displayed on the cart page
const cartTotalText = await page
  .getByRole('status', { name: 'Total' })
  .textContent();

// Retrieve the quantity displayed on the cart page
const cartQuantityText = await page
  .getByRole('spinbutton', { name: 'Choose quantity' })
  .inputValue();

// Convert the cart Subtotal into a numeric value
const cartSubtotal = Number(cartSubtotalText.replace(/[^0-9.]/g, ''));

// Convert the cart Total into a numeric value
const cartTotal = Number(cartTotalText.replace(/[^0-9.]/g, ''));

// Convert the cart quantity into a numeric value
const cartQuantity = Number(cartQuantityText);

// Verify that the cart Subtotal equals the expected cart total price
expect(cartSubtotal).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the cart Total equals the expected cart total price
expect(cartTotal).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the cart Subtotal and Total have the same value
expect(cartSubtotal).toBeCloseTo(cartTotal, 2);

// Verify that the quantity displayed on the cart page equals the previously selected quantity
expect(cartQuantity).toBe(Number(selectedQuantity));

// Locate and click the "Checkout" link to proceed to the payment page
await page.getByRole('link', { name: 'Checkout' }).click();

// Assertion
// Verify that the amount value appear in the payment screen is the same as that appear in the cart page 

// Retrieve the Subtotal displayed in the payment-page order summary
const paymentSubtotalText = await page.getByText('US$').nth(2).textContent();

// Retrieve the Total displayed in the payment-page order summary
const paymentTotalText = await page.getByText('US$').nth(3).textContent();

// Retrieve the total amount displayed next to the item name
const paymentItemTotalText = await page.getByLabel('Price US$').textContent();

// Convert the payment-page Subtotal into a numeric value
const paymentSubtotal = Number(paymentSubtotalText.replace(/[^0-9.]/g, ''));

// Convert the payment-page Total into a numeric value
const paymentTotal = Number(paymentTotalText.replace(/[^0-9.]/g, ''));

// Convert the item total into a numeric value
const paymentItemTotal = Number(paymentItemTotalText.replace(/[^0-9.]/g, ''));

// Verify that the payment-page Subtotal equals the cart Subtotal
expect(paymentSubtotal).toBeCloseTo(cartSubtotal, 2);

// Verify that the payment-page Total equals the cart Subtotal
expect(paymentTotal).toBeCloseTo(cartSubtotal, 2);

// Verify that the amount next to the item name equals the cart Subtotal
expect(paymentItemTotal).toBeCloseTo(cartSubtotal, 2);

// Read the Valid email from the .env file
const valid_email = process.env.Login_Valid_EMAIL;

// Read the Invalid email from the .env file
const invalid_email = process.env.Login_Invalid_EMAIL;

// Enter invalid email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(invalid_email);

// Press Tab to move focus away from the Email field and trigger validation
await page.getByRole('textbox', { name: 'Email' }).press('Tab');

// Locate the email validation message using its XPath
const invalidEmailError = page.locator('xpath=/html/body/div[1]/div/div[3]/div/main/div/div/div/div[2]/div[1]/div/div/div/div/div/div/div/div[2]/div/div[1]/section/div/div[2]/div[1]/div[2]/div[1]/div/div/div/form/fieldset/div/div[1]/div[1]/div/div[2]/div[2]/div');

//Assertion
// Verify that the relevant error message will appear when invalid email has entered

// Verify that the expected invalid-email error message is visible
await expect(invalidEmailError).toHaveText('Enter an email address like example@mysite.com.');

// Clear the invalid email from the Email field
await page.getByRole('textbox', { name: 'Email' }).clear();

// Enter the valid email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(valid_email);

// Store the First name value for reuse in later test steps and assertions
const firstName = 'Fahd';

// Store the Last name value for reuse in later test steps and assertions
const lastName = 'Elshaikh';

// Fill in the First name field using the stored value
await page.getByRole('textbox', { name: 'First name' }).fill(firstName);

// Fill in the Last name field using the stored value
await page.getByRole('textbox', { name: 'Last name' }).fill(lastName);

// Enter an invalid phone number
await page.getByRole('textbox', { name: 'Phone. Phone' }).fill('0100057321');

// Press Tab to move focus away from the Phone field and trigger validation
await page.getByRole('textbox', { name: 'Phone. Phone' }).press('Tab');

//Assertion

// Verify that the expected invalid-phone error message is visible
await expect(page.getByText('Enter a valid phone number.')).toBeVisible();

// Clear the invalid phone number from the Phone field
await page.getByRole('textbox', { name: 'Phone. Phone' }).clear();

// Replace the invalid phone number with a valid phone number
await page.getByRole('textbox', { name: 'Phone. Phone' }).fill('01000573212');

// Open the Country/Region dropdown list
await page.getByRole('combobox', { name: 'Country/Region' }).click();

// Select Egypt from the Country/Region list
await page.getByText('Egypt', { exact: true }).click();

// Fill in the Address field
await page.getByRole('combobox', { name: 'Address' }).fill('Haram Hospital');

// Locate the City textbox and fill it with "El Talbia"
await page.getByRole('textbox', { name: 'City' }).fill('El Talbia');

// Open the Region dropdown list
await page.getByRole('combobox', { name: 'Region', exact: true }).click();

// Select Giza from the Region list
await page.getByText('Giza', { exact: true }).click();

// Fill in the Zip / Postal code field
await page.getByRole('textbox', { name: 'Zip / Postal code' }).fill('9999');

// Click the Continue button
await page.getByRole('button', { name: 'Continue' }).click();

await page.waitForTimeout(2000);

// Retrieve the item price displayed next to the product name on the checkout page
const checkoutItemPriceText = await page.getByLabel('Price US$').textContent();

// Retrieve the subtotal displayed in the checkout order summary
const checkoutSubtotalText = await page.getByText('US$').nth(2).textContent();

// Retrieve the total displayed in the checkout order summary
const checkoutTotalText = await page.getByText('US$').nth(3).textContent();

// Convert the checkout item price into a numeric value
const checkoutItemPrice = Number(checkoutItemPriceText.replace(/[^0-9.]/g, ''));

// Convert the checkout subtotal into a numeric value
const checkoutSubtotal = Number(checkoutSubtotalText.replace(/[^0-9.]/g, ''));

// Convert the checkout total into a numeric value
const checkoutTotal = Number(checkoutTotalText.replace(/[^0-9.]/g, ''));

// Verify that the checkout item price equals the total price fetched earlier
expect(checkoutItemPrice).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the checkout subtotal equals the total price fetched earlier
expect(checkoutSubtotal).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the checkout total equals the total price fetched earlier
expect(checkoutTotal).toBeCloseTo(expectedCartTotalPrice, 2);

// Click the Continue button after all price assertions pass
await page.getByRole('button', { name: 'Continue' }).click();

// Locate and click the "Place Order & Pay" button to submit the order
await page.getByRole('button', { name: 'Place Order & Pay' }).click();

await page.waitForTimeout(3000);

// Asseration

// Verify that the 
// 1- success message appear to the customer when the order purchase success
// 2- verify that the 1st, 2nd name used while creating the order appear next to the Thank you 

// Combine the stored first and last names into the expected full name
const expectedFullName = `${firstName} ${lastName}`;

// Locate the successful-order message containing the expected full name
const orderSuccessMessage = page.getByText(new RegExp(`Thank you,\\s*${expectedFullName}`, 'i'));

// Verify that the successful-order message is visible
await expect(orderSuccessMessage).toBeVisible();

// Verify that the successful-order message contains the expected full name
await expect(orderSuccessMessage).toContainText(expectedFullName);

// Stop the test with a clear error if the order-confirmation message is not displayed
//await expect(orderSuccessMessage, `Order confirmation was not displayed for ${expectedFullName}.`).toBeVisible();

// Locate and click the "Continue Browsing" link after the purchase is successful
await page.getByRole('link', { name: 'Continue Browsing' }).click();

// Verify that the customer is redirected to the home page and the main page title is visible
await expect(page.getByRole('link', { name: 'Software Testing 101', exact: true })).toBeVisible();

});