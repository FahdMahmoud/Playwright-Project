import{test,expect} from '@playwright/test';

// Import keyword is used to bring in modules, classes, or specific elements from another file or module in JavaScript.
// So we import URLs class into the test script This allows us to access and use the static properties 
// defined in the URLs class within our current file.
import {URLs} from '../../Common/Urls';
console.log(URLs.pageLinkHomePage);

// Load the variables from the .env file into process.env
import dotenv from 'dotenv';
dotenv.config();

// import the class that will contains the xpath locators of the purchase flow pages 
import {pagePLP} from '../../PageObjects/PLPpageLocators';
import {pageProduct} from '../../PageObjects/PLPpageLocators';
import {pageCart} from '../../PageObjects/PLPpageLocators';
import {pageCustomerDetails} from '../../PageObjects/PLPpageLocators';
import {pageOrderConfirmation} from '../../PageObjects/PLPpageLocators';


// Purchase flow using valid data in the payment screen
test.only('E2E Purchase Flow with Xpath Locator', async ({ page }) => {

// Home page ////////////////////////////////////////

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

  // Create an instance, This is necessary to access the locators and 
  // any additional functionality provided by the class.
  // const is a keyword used to declare a constant variable. A constant is a value that cannot be reassigned once it's defined.
  // plpPage is the nmae of the variable that will hold the class instance.
  // The "New" keyword is used to create a new instance of the class JS.
  // "pagePLP" is the class that we imported earlier.
  // The page object provides access to the current browser page, allowing the class to interact with elements on that page.

  // Classes Instance Section
  const plpPage = new pagePLP(page);
  const productPage = new pageProduct(page);
  const cartPage = new pageCart(page);
  const customerDetailsPage = new pageCustomerDetails(page);
  const oderConfirmationPage = new pageOrderConfirmation(page);

   // Locate and hover over the "Automation" link using its its attribute value "XPath ID"
   // The xpath is stored in the pagePLP class inside the PLPpageLocator file
   // and we intract with using the created instance plpPage
   const linkAutomation = page.locator(plpPage.linkAutomation);

   await linkAutomation.hover();

   await page.waitForTimeout(3000);

   // Locate and click the "Shop" link using its attribute value "XPath ID" 
   const linkShop = page.locator(plpPage.linkShop);
   await linkShop.click();

  //////////////////////////////////////////////////////////

  // All product page //////////////////////////////////////

   // Locate and click the "Sorting" link using its accessible role and name
   const linkSorting = page.locator(productPage.linkSorting);
   await linkSorting.click();

   // Wait until the Sorting page finishes loading
   await page.waitForLoadState('domcontentloaded');

   // Apply 80 percent zoom to the Sorting page
   await page.evaluate(() => {
   document.documentElement.style.zoom = '80%';
   });

   await page.waitForTimeout(3000);

   // Locate the Americano product using its xpath locator
   const americanoProduct = page.locator(productPage.americanoProduct);

   // Scroll the Americano product into the visible viewport
   await americanoProduct.scrollIntoViewIfNeeded();

   // Verify that the Americano product is visible
   await expect(americanoProduct).toBeVisible();
 
   // Locate the price part inside the Americano product using a relative XPath
   const americanoPriceElement = americanoProduct.locator(productPage.americanoPriceElement);

   // Retrieve the displayed price text of one Americano item
   const americanoPriceText = await americanoPriceElement.textContent();

   // Convert the item price text into a numeric value by removing currency symbols and other text
   const americanoPrice = Number(americanoPriceText.replace(/[^0-9.]/g, ''));

   // Click the Increment button to increase the quantity from 1 to 2  "//Parent//Child" xpath locator
   // However we store the value of the parent in a constant earlier "americanoProduct" so we wrote the const "parent" + child
   // xpath=//div[@data-slug="americano"]//button[@class="sIFdXIM sj_echW sU_qbtH has-custom-focus"]'
   // Locate the Increment button specifically inside the Americano product

   const buttonAmrIncrement = americanoProduct.locator(productPage.buttonAmrIncrement);
   
   // Scroll the Increment button into the visible viewport
   await buttonAmrIncrement.scrollIntoViewIfNeeded();

   // Verify that the Increment button is visible and enabled
   await expect(buttonAmrIncrement).toBeVisible();

   await buttonAmrIncrement.click();

   // Locate the product Quantaty using its XPath (//Parent//Child)
   const americanoQuantityField = americanoProduct.locator(productPage.americanoQuantityField);

   await page.waitForTimeout(4000);

  // Retrieve the current product quantity
   const currentAmricanoQuantity = await americanoQuantityField.inputValue();

   // Verify that the product quantity becomes 2 after clicking Increment
   await expect(americanoQuantityField).toHaveValue('2');

   // Display the current product quantity in the terminal after the 1st increment (Q=2)
   console.log('Current selected item count after first increment:',currentAmricanoQuantity);

   // Locate the Americano product group and click the "Add to Cart" button from the main menu
   const buttonAddToCartAmricano = americanoProduct.locator(productPage.buttonAddToCartAmricano);
   
   await buttonAddToCartAmricano.waitFor({state: 'visible'});
   await buttonAddToCartAmricano.click();

   //We recommend adding .waitFor() when navigating between web pages or when an element requires time to load 
   //before it can be interacted with. This ensures that the script waits for the page or element to be fully ready, 
   //preventing errors caused by trying to interact with elements that haven't loaded yet.
   
// Locate the visible Add one button using its stable accessible label
// const buttonAddOne = page.getByLabel('Add one').filter({visible: true});
// Locate the Add one button in the side cart (parent//child) xpath
const buttonAddOne = page.locator(productPage.buttonAddOne);

// Verify that the Add one button is visible
await expect(buttonAddOne).toBeVisible({timeout: 10000});

// Scroll the Add one button into the visible area
await buttonAddOne.scrollIntoViewIfNeeded();

// Verify that the Add one button is visible
await expect(buttonAddOne).toBeVisible();

// Click the Add one button in the cart side menu to increase the cart quantity from 2 to 3
await buttonAddOne.click();

// Locate the cart quantity field in the side cart
const sideCartQuantityField = page.locator (productPage.sideCartQuantityField);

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
const totalItemsPriceLocator = page.locator(productPage.totalItemsPriceLocator);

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
const buttonViewCart = page.locator(productPage.buttonViewCart);
await buttonViewCart.click();

await page.waitForTimeout(2000);

// My Cart ///////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////////

// Assertion on the cart page that the total amount and quantity equal the values appear in the previous page

// Retrieve the Subtotal displayed on the cart page
const cartSubtotalText = await page.locator(cartPage.cartSubtotalText).textContent();

// Retrieve the Total displayed on the cart page
const cartTotalText = await page.locator(cartPage.cartTotalText).textContent();

// Retrieve the quantity displayed on the cart page
const cartQuantityText = await page.locator(cartPage.cartQuantityText).inputValue();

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
const buttonCartCheckout = page.locator(cartPage.buttonCartCheckout);
await buttonCartCheckout.click();

///////////////////////////////////////////////////////////

// Customer Details Page ///////////////////////////////////////////

// Assertion
// Verify that the amount value appear in the payment screen is the same as that appear in the cart page 

// Retrieve the Subtotal displayed in the payment-page order summary using attribute value
//const paymentSubtotalText = await page.locator('xpath=//span[@class="sL_PmVr oeDECSi---typography-11-runningText oeDECSi---priority-7-primary s__2YaDIu"]').textContent();

// Retrieve the payment subtotal using the stable total-row data-hook instead of generated class names
const paymentSubtotalText = await page.locator(customerDetailsPage.paymentSubtotalText).textContent();

// Retrieve the Total displayed in the payment-page order summary parent-child xpath
const paymentTotalText = await page.locator(customerDetailsPage.paymentTotalText).textContent();

// Retrieve the total amount displayed next to the item name using attribute value
const paymentItemTotalText = await page.locator(customerDetailsPage.paymentItemTotalText).textContent();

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

// We can use either the env file or class to store the test data 

// Read the Valid email from the .env file
const valid_email = process.env.Login_Valid_EMAIL;

// Read the Invalid email from the .env file
const invalid_email = process.env.Login_Invalid_EMAIL;

// Store the First name value for reuse in later test steps and assertions
const firstName = process.env.First_Name;

// Store the Last name value for reuse in later test steps and assertions
const lastName = process.env.Last_Name;

// Enter invalid email address in the Email field
await page.locator(customerDetailsPage.emailField).fill(invalid_email);

// Press Tab to move focus away from the Email field and trigger validation
await page.locator(customerDetailsPage.emailField).press('Tab');

// Locate the email validation message using its XPath
const invalidEmailError = page.locator(customerDetailsPage.invalidEmailError);

//Assertion
// Verify that the relevant error message will appear when invalid email has entered

// Verify that the expected invalid-email error message is visible
await expect(invalidEmailError).toHaveText('Enter an email address like example@mysite.com.');

await page.waitForTimeout(2000);

// Clear the invalid email from the Email field
await page.locator(customerDetailsPage.emailField).clear();

// Enter the valid email address in the Email field
await page.locator(customerDetailsPage.emailField).fill(valid_email);

// Fill in the First name field using the stored value
await page.locator(customerDetailsPage.firstNameField).fill(firstName);

// Fill in the Last name field using the stored value
await page.locator(customerDetailsPage.lastNameField).fill(lastName);

// Enter an invalid phone number
await page.locator(customerDetailsPage.phoneNumberField).fill(process.env.Invalid_Phone);

// Press Tab to move focus away from the Phone field and trigger validation
await page.locator(customerDetailsPage.phoneNumberField).press('Tab');

//Assertion

// Verify that the expected invalid-phone error message is visible
await expect(page.locator(customerDetailsPage.invalidPhoneError)).toBeVisible();

// Clear the invalid phone number from the Phone field
await page.locator(customerDetailsPage.phoneNumberField).clear();

// Replace the invalid phone number with a valid phone number
await page.locator(customerDetailsPage.phoneNumberField).fill(process.env.Valid_Phone);

// Open the Country/Region dropdown list
await page.locator(customerDetailsPage.countryField).click();

// Select Egypt from the Country/Region list
await page.locator(customerDetailsPage.countryEgypt).click();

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
await page.locator(customerDetailsPage.zipCodeField).fill(process.env.Zip_Code);

// Click the Continue button after entering the Customer Details "before save" 
await page.locator(customerDetailsPage.buttonContinueBeforeSaveCD).click();

await page.waitForTimeout(2000);

// Retrieve the item price displayed next to the product name on the checkout page
const checkoutItemPriceText = await page.locator(customerDetailsPage.paymentItemTotalText).textContent();

// Extract all numeric amounts displayed in the product-price element
const checkoutItemPriceMatches  = checkoutItemPriceText?.match(/\d+(?:\.\d{1,2})?/g);

// Use the last monetary amount displayed next to the item
const checkoutItemPrice = Number(checkoutItemPriceMatches.at(-1));

// Retrieve the subtotal displayed in the checkout order summary
const checkoutSubtotalText = await page.locator(customerDetailsPage.paymentSubtotalText).textContent();

// Extract the first monetary amount from the Subtotal text
const checkoutSubtotal = Number(checkoutSubtotalText?.match(/\d+(?:\.\d{1,2})?/)?.[0]);

// Retrieve the total displayed in the checkout order summary
const checkoutTotalText = await page.locator(customerDetailsPage.paymentTotalText).textContent();

// Extract the first monetary amount from the Total text
const checkoutTotal = Number(checkoutTotalText?.match(/\d+(?:\.\d{1,2})?/)?.[0]);

// Verify that the checkout subtotal equals the total price fetched earlier
expect(checkoutSubtotal).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the checkout item price equals the total price fetched earlier
expect(checkoutItemPrice).toBeCloseTo(expectedCartTotalPrice, 2);

// Verify that the checkout total equals the total price fetched earlier
expect(checkoutTotal).toBeCloseTo(expectedCartTotalPrice, 2);

 // Locate and click the Continue button after the customer details are saved
 const buttonContinue = page.locator(customerDetailsPage.buttonContinueAfterSaveCD);
 await buttonContinue.click();

// Locate and click the Place Order button 
const buttonPlaceOrder = page.locator(customerDetailsPage.buttonPlaceOrder); 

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

////////////////////////////////////////////////////////////////

// Order Confirmtion Page /////////////////////////////////////

// Locate the successful-order confirmation title
const orderSuccessMessage = page.locator(oderConfirmationPage.msgOrderConfirm);

// Verify that the successful-order message is visible
await expect(orderSuccessMessage).toBeVisible();

// Verify that the successful-order message contains the expected full name
await expect(orderSuccessMessage).toContainText(`Thank you, ${expectedFullName}`);

// Locate and click the "Continue Browsing" link after the purchase is successful
await page.locator(oderConfirmationPage.linkContinueBrowsing).click();

// Verify that the customer is redirected to the home page and the main page title is visible
await expect(page.locator(oderConfirmationPage.titleHomePage)).toBeVisible();
 
});