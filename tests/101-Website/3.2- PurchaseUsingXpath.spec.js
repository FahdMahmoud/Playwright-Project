import{test,expect} from '@playwright/test';

// Import keyword is used to bring in modules, classes, or specific elements from another file or module in JavaScript.
// So we import URLs class into the test script This allows us to access and use the static properties 
// defined in the URLs class within our current file.
import {URLs} from '../../Common/Urls';
console.log(URLs.pageLinkHomePage);

// Load the variables from the .env file into process.env
import dotenv from 'dotenv';
dotenv.config();

// Purchase flow using valid data in the payment screen
test.only('E2E Purchase Flow with Xpath Locator', async ({ page }) => {

  // Allow the complete test to run for a maximum of 90 seconds This controls the complete test:
  test.setTimeout(90000);

    // Set a large desktop viewport before opening the website
  await page.setViewportSize({
  width: 1366,
  height: 768
  });

  // Open the Testing 101 website and wait for the HTML document to load
  await page.goto(URLs.pageLinkHomePage, {waitUntil: 'domcontentloaded',timeout: 30000});

  // Zoom the webpage out to approximately 80 percent
   await page.evaluate(() => {
  document.documentElement.style.zoom = '80%';
  });
 
  await page.waitForTimeout(3000);

   // Locate and hover over the "Automation" link using its its attribute value "XPath ID"
   const linkAutomation = page.locator('xpath=//p[@id="comp-jy5vlzj82label"]');
   await linkAutomation.hover();

   await page.waitForTimeout(3000);

   // Locate and click the "Shop" link using its attribute value "XPath ID" 
   const linkShop = page.locator('xpath=//p[@id="comp-jy5vlzj8moreContainer4label"]');
   await linkShop.click();

   // Locate and click the "Sorting" link using its accessible role and name
   const linkSorting = page.locator('xpath=//span[text()="Sorting"]');
   await linkSorting.click();

   // Wait until the Sorting page finishes loading
await page.waitForLoadState('domcontentloaded');

// Apply 80 percent zoom to the Sorting page
await page.evaluate(() => {
  document.documentElement.style.zoom = '80%';
});

   await page.waitForTimeout(3000);

   // Locate the Americano product using its xpath locator
   const americanoProduct = page.locator('xpath=//div[@data-slug="americano"]');

   // Scroll the Americano product into the visible viewport
   await americanoProduct.scrollIntoViewIfNeeded();

   // Verify that the Americano product is visible
   await expect(americanoProduct).toBeVisible();
 
   // Locate the price part inside the Americano product using a relative XPath
   const americanoPriceElement = americanoProduct.locator('xpath=//span[@class="cfpn1d"]');

   // Retrieve the displayed price text of one Americano item
   const americanoPriceText = await americanoPriceElement.textContent();

   // Convert the item price text into a numeric value by removing currency symbols and other text
   const americanoPrice = Number(americanoPriceText.replace(/[^0-9.]/g, ''));

   // Click the Increment button to increase the quantity from 1 to 2  "//Parent//Child" xpath locator
   // However we store the value of the parent in a constant earlier "americanoProduct" so we wrote the const "parent" + child
   // xpath=//div[@data-slug="americano"]//button[@class="sIFdXIM sj_echW sU_qbtH has-custom-focus"]'
   // Locate the Increment button specifically inside the Americano product

   const buttonAmrIncrement = americanoProduct.locator('xpath=.//button[@name="increment"]');
   
   // Scroll the Increment button into the visible viewport
   await buttonAmrIncrement.scrollIntoViewIfNeeded();

   // Verify that the Increment button is visible and enabled
   await expect(buttonAmrIncrement).toBeVisible();

   await buttonAmrIncrement.click();

   // Locate the product Quantaty using its XPath (//Parent//Child)
   const americanoQuantityField = americanoProduct.locator('xpath=.//input[@aria-label="Quantity"]');

   await page.waitForTimeout(4000);

  // Retrieve the current product quantity
   const currentAmricanoQuantity = await americanoQuantityField.inputValue();

   // Verify that the product quantity becomes 2 after clicking Increment
   await expect(americanoQuantityField).toHaveValue('2');

   // Display the current product quantity in the terminal after the 1st increment (Q=2)
   console.log('Current selected item count after first increment:',currentAmricanoQuantity);

   // Locate the Americano product group and click the "Add to Cart" button from the main menu
   const buttonAddToCartAmricano = americanoProduct.locator('xpath=//span[text()="Add to Cart"]');
   await buttonAddToCartAmricano.waitFor({state: 'visible'});
   await buttonAddToCartAmricano.click();

   //We recommend adding .waitFor() when navigating between web pages or when an element requires time to load 
   //before it can be interacted with. This ensures that the script waits for the page or element to be fully ready, 
   //preventing errors caused by trying to interact with elements that haven't loaded yet.
   
// Locate the visible Add one button using its stable accessible label
const buttonAddOne = page.getByLabel('Add one').filter({visible: true});
// Locate the Add one button in the side cart (parent//child) xpath
//const buttonAddOne = page.locator('xpath=//div[@id="Containercomp-m5f5th0k"]//button[@class="sLDRF0W spMvptW sdvFj_v has-custom-focus"]');

// Verify that the Add one button is visible
await expect(buttonAddOne).toBeVisible({timeout: 10000});

// Scroll the Add one button into the visible area
await buttonAddOne.scrollIntoViewIfNeeded();

// Verify that the Add one button is visible
await expect(buttonAddOne).toBeVisible();

// Click the Add one button in the cart side menu to increase the cart quantity from 2 to 3
await buttonAddOne.click();

// Locate the cart quantity field in the side cart
const sideCartQuantityField = page.locator ('xpath=//input[@aria-label="Choose quantity"]');

// Verify that the quantity becomes 3
await expect(sideCartQuantityField).toHaveValue('3');

// Retrieve the selected cart quantity as text
const selectedQuantityText = await sideCartQuantityField.inputValue();

// Convert the selected cart quantity "side menu" into a number
const selectedQuantity = Number(selectedQuantityText);

// Display the current product quantity in the terminal after the 2nd increment (Q=3)
console.log('Current selected item count after second increment from cart side increment:',selectedQuantity);

// Calculate the expected total price using the item price and selected quantity
const expectedCartTotalPrice = americanoPrice * selectedQuantity;

// Display the calculated expected cart total
console.log('Expected cart total price:',expectedCartTotalPrice.toFixed(2));

// Locate the displayed total price in the cart side menue
const totalItemsPriceLocator = page.locator('xpath=//div[@class="OoDGxd"]');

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
const sideTotalItemsPrice = Number(
  totalItemsPriceText.replace(/[^0-9.]/g, '')
);

// Display the actual updated cart total
console.log('Displayed cart total price:',sideTotalItemsPrice.toFixed(2));


// Assertion

// Verify that the displayed cart total equals the item price multiplied by the selected quantity checks precision to two decimal places
// Explicitly assert that the displayed cart total equals the expected total
expect(expectedCartTotalPrice).toBeCloseTo(sideTotalItemsPrice, 2);

// Locate and click the View Cart button in the side menu to proceed to the cart page
const buttonViewCart = page.locator('xpath=//div[@class="swz4Kl_"]');
await buttonViewCart.click();

await page.waitForTimeout(2000);

// Assertion on the cart page that the total amount and quantity equal the values appear in the previous page

// Retrieve the Subtotal displayed on the cart page
const cartSubtotalText = await page.locator('xpath=//dd[@data-wix-sub-totals-value="SubTotals.Value"]').textContent();

// Retrieve the Total displayed on the cart page
const cartTotalText = await page.locator('xpath=//dd[@data-hook="Total.Value"]').textContent();

// Retrieve the quantity displayed on the cart page
const cartQuantityText = await page.locator('xpath=//input[@aria-label="Choose quantity"]').inputValue();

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

// Locate and click the "Checkout" button to proceed to the payment page
const buttonCartCheckout = page.locator('xpath=//span[text()="Checkout"]');
await buttonCartCheckout.click();

// Assertion
// Verify that the amount value appear in the payment screen is the same as that appear in the cart page 

// Retrieve the Subtotal displayed in the payment-page order summary using attribute value
//const paymentSubtotalText = await page.locator('xpath=//span[@class="sL_PmVr oeDECSi---typography-11-runningText oeDECSi---priority-7-primary s__2YaDIu"]').textContent();

// Retrieve the payment subtotal using the stable total-row data-hook instead of generated class names
const paymentSubtotalText = await page.locator('xpath=//dl[@data-hook="TotalsSectionDataHooks.SubtotalRow"]//dd[@data-hook="total-row-value"]').textContent();

// Retrieve the Total displayed in the payment-page order summary parent-child xpath
const paymentTotalText = await page.locator('xpath=//dd[@data-hook="total-row-value"]//span[@data-hook="TotalsSectionDataHooks.TotalRowValue"]').textContent();

// Retrieve the total amount displayed next to the item name using attribute value
const paymentItemTotalText = await page.locator('xpath=//li[@data-hook="LineItemDataHooks.LineItemWrapper"]//span[@data-hook="LineItemDataHooks.Price"]').textContent();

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
await page.locator('xpath=//input[@aria-label="Email"]').fill(invalid_email);

// Press Tab to move focus away from the Email field and trigger validation
await page.locator('xpath=//input[@aria-label="Email"]').press('Tab');

// Locate the email validation message using its XPath
const invalidEmailError = page.locator('xpath=//div[@data-hook="field-error-email"]');

//Assertion
// Verify that the relevant error message will appear when invalid email has entered

// Verify that the expected invalid-email error message is visible
await expect(invalidEmailError).toHaveText('Enter an email address like example@mysite.com.');

await page.waitForTimeout(2000);

// Clear the invalid email from the Email field
await page.locator('//input[@id="form-field-input-3208810e-3ba7-495a-8bb9-d3c567e2119f-TPAMultiSection_ltbvfekh-"]').clear();

// Enter the valid email address in the Email field
await page.locator('//input[@id="form-field-input-3208810e-3ba7-495a-8bb9-d3c567e2119f-TPAMultiSection_ltbvfekh-"]').fill(valid_email);

// Store the First name value for reuse in later test steps and assertions
const firstName = 'Fahd';

// Store the Last name value for reuse in later test steps and assertions
const lastName = 'Elshaikh';

// Fill in the First name field using the stored value
await page.locator('xpath=//input[@id="form-field-input-f845502f-b248-4c86-c784-9a7e5111c9fb-TPAMultiSection_ltbvfekh-dc417a9b"]').fill(firstName);

// Fill in the Last name field using the stored value
await page.locator('xpath=//input[@id="form-field-input-d7a77011-2501-4b61-2141-5ba30e8a3b1e-TPAMultiSection_ltbvfekh-dc417a9b"]').fill(lastName);

// Enter an invalid phone number
await page.locator('xpath=//input[@aria-label="Phone. Phone"]').fill('0100057321');

// Press Tab to move focus away from the Phone field and trigger validation
await page.locator('xpath=//input[@aria-label="Phone. Phone"]').press('Tab');

//Assertion

// Verify that the expected invalid-phone error message is visible
await expect(page.locator('xpath=//div[@id="form-field-error-8ec4abfb-80a4-4097-973d-f07a55484fa7-TPAMultiSection_ltbvfekh-"]')).toBeVisible();

// Clear the invalid phone number from the Phone field
await page.locator('xpath=//input[@aria-label="Phone. Phone"]').clear();

// Replace the invalid phone number with a valid phone number
await page.locator('xpath=//input[@aria-label="Phone. Phone"]').fill('01000573212');

// Open the Country/Region dropdown list
await page.locator('xpath=//div[@data-hook="form-field-country"]').click();

// Select Egypt from the Country/Region list
await page.locator('xpath=//div[@id=":r2:-content_option-EG"]').click();

await page.waitForTimeout(2000);

// Locate the address field and Fill in "Haram" as a value in the Address field
// Locate the active Address autocomplete field using its accessible role and name
const addressField = page.getByRole('combobox', {name: 'Address',exact: true});
//const addressField = page.locator('input[aria-label="Address"]:visible').last();

// Verify that the Address input is visible and editable
 await expect(addressField).toBeEditable({timeout: 10000});

// Type "Haram" character by character to trigger autocomplete
await addressField.pressSequentially('Haram', {delay: 200});

// Retrieve the ID of the autocomplete popup connected to the Address field
const suggestionsPopupId = await addressField.getAttribute('aria-controls');

// Stop the test if the Address field does not reference an autocomplete popup
if (!suggestionsPopupId) {
  throw new Error('The Address autocomplete popup ID was not found.');}

// Locate the autocomplete popup using the ID from aria-controls
const suggestionsPopup = page.locator(
  `[id="${suggestionsPopupId}"]`);

// Wait until the autocomplete popup becomes visible
await expect(suggestionsPopup).toBeVisible({
  timeout: 15000
});

// Locate the suggestion containing "Haram Hospital"
const haramHospitalOption = suggestionsPopup
  .locator('[id*="_option-"]')
  .filter({
    hasText: /Haram Hospital/i
  })
  .first();

// Verify that the Haram Hospital suggestion is visible
await expect(haramHospitalOption).toBeVisible({
  timeout: 10000
});

// Click the Haram Hospital suggestion
await haramHospitalOption.click();

// Verify that the Address field was updated with the selected address
await expect(addressField).toHaveValue(/Haram Hospital/i);

await page.waitForTimeout(2000);

// The City and Region are not located or selected as they will be auto selected once select the address

// Open the Region dropdown list
//await page.locator('xpath=//div[@data-hook="form-field-subdivision"]//span[@class="sLKcrhS"]').click(); 

// Select Giza from the Region list
//await page.locator('xpath=//input[@class="sCeK20F" and @value="Giza"]').click();

// Fill in the Zip / Postal code field
await page.locator('xpath=//input[@aria-label="Zip / Postal code"]').fill('9999');

// Click the Continue button
await page.locator('xpath=//div[@class="shlGd4v"]//button[@type="button"]').click();

await page.waitForTimeout(2000);

// Retrieve the item price displayed next to the product name on the checkout page
const checkoutItemPriceText = await page.locator('xpath=//div[@class="szfdWGy sAQ1iNx"]').textContent();

// Retrieve the subtotal displayed in the checkout order summary
const checkoutSubtotalText = await page.locator('xpath=//dd[@data-hook="total-row-value"] //span[@data-hook="totals-row-value-text"]').textContent();

// Retrieve the total displayed in the checkout order summary
const checkoutTotalText = await page.locator('xpath=//dd[@data-hook="total-row-value"] //span[@data-hook="TotalsSectionDataHooks.TotalRowValue"]').textContent();

// Extract all numeric amounts displayed in the product-price element
const checkoutItemPriceMatches  = checkoutItemPriceText?.match(/\d+(?:\.\d{1,2})?/g);

// Use the last monetary amount displayed next to the item
const checkoutItemPrice = Number(checkoutItemPriceMatches.at(-1));

// Convert the checkout item price into a numeric value
//const checkoutItemPrice = Number(checkoutItemPriceText.replace(/[^0-9.]/g, ''));

// Extract the first monetary amount from the Subtotal text
const checkoutSubtotal = Number(checkoutSubtotalText?.match(/\d+(?:\.\d{1,2})?/)?.[0]);

// Extract the first monetary amount from the Total text
const checkoutTotal = Number(checkoutTotalText?.match(/\d+(?:\.\d{1,2})?/)?.[0]);

// Convert the checkout subtotal into a numeric value
//const checkoutSubtotal = Number(checkoutSubtotalText.replace(/[^0-9.]/g, ''));

// Convert the checkout total into a numeric value
//const checkoutTotal = Number(checkoutTotalText.replace(/[^0-9.]/g, ''));

// Verify that the checkout item price equals the total price fetched earlier
expect(checkoutItemPrice).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the checkout subtotal equals the total price fetched earlier
expect(checkoutSubtotal).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the checkout total equals the total price fetched earlier
expect(checkoutTotal).toBeCloseTo(expectedCartTotalPrice, 2);

 // Locate and click the Continue button after all price assertions are passed
 const buttonContinue = page.locator('xpath=//div[@class="sWBGZlv"] //button[@type="button"]')
 await buttonContinue.click();

// Locate and click the Place Order button 
const buttonPlaceOrder = page.locator('xpath=//button[@data-hook="place-order-button"]'); 

// wait until the button becomes visiable
await buttonPlaceOrder.waitFor({state: 'visible'});

// Click the "Place Order & Pay" button to submit the order
await buttonPlaceOrder.click();

await page.waitForTimeout(3000);

// Asseration

// Verify that the 
// 1- success message appear to the customer when the order purchase success
// 2- verify that the 1st, 2nd name used while creating the order appear next to the Thank you 

// Combine the stored first and last names into the expected full name
const expectedFullName = `${firstName} ${lastName}`;

// Locate the successful-order confirmation title
const orderSuccessMessage = page.locator('xpath=//span[@data-hook="HeaderDataHook.title"]');

// Verify that the successful-order message is visible
await expect(orderSuccessMessage).toBeVisible();

// Verify that the successful-order message contains the expected full name
await expect(orderSuccessMessage).toContainText(`Thank you, ${expectedFullName}`);

// Stop the test with a clear error if the order-confirmation message is not displayed
//await expect(orderSuccessMessage, `Order confirmation was not displayed for ${expectedFullName}.`).toBeVisible();

// Locate and click the "Continue Browsing" link after the purchase is successful
await page.locator('xpath=//a[@class="Rs3riP" and text()="Continue Browsing"]').click();

// Verify that the customer is redirected to the home page and the main page title is visible
await expect(page.locator('xpath=//a//span[@class="wixui-rich-text__text" and text()="Software Testing 101"]')).toBeVisible();
 
});