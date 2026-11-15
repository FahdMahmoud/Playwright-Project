import{test,expect} from '@playwright/test';

// Import keyword is used to bring in modules, classes, or specific elements from another file or module in JavaScript.
import {URLs} from '../../Common/Urls';

// Load the variables from the .env file into process.env
// require('dotenv').config();
import dotenv from 'dotenv';
dotenv.config();

test('Add a new address in my account', async ({ page }) => {

   // Allow the complete test to run for a maximum of 90 seconds This controls the complete test:
  test.setTimeout(90000);

  // Open the website
  // await page.goto('https://www.testing101.net/');
  await page.goto (URLs.pageLinkHomePage);

  // Read the Testing 101 password from the .env file
const password = process.env.LOGIN_PASSWORD;

// Read the Testing 101 email from the .env file
const valid_email = process.env.Login_Valid_EMAIL;

// Stop the test with a clear message if the password is missing
if (!password) {
  throw new Error('Login_PASSWORD is not defined in the .env file');
}

// Stop the test with a clear message if the valid email is missing in env file
if (!valid_email) {
  throw new Error('Login_Valid_Email is not defined in the .env file');
}

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(2000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

await page.waitForTimeout(2000);

// Enter the email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(valid_email);

// Enter the password obtained from the environment variable
await page.getByRole('textbox', { name: 'Password' }).fill(password);

await page.waitForTimeout(2000);

// Locate and click the Login button after filling in the E/P using its test ID
await page.getByTestId('buttonElement').click();

// Assertion: Check if "fahd.tiger202" account menu is visable after login This controls only one assertion:
await expect(page.getByTestId('handle-button')).toBeVisible({ timeout: 20000 });

// Locate and click the menu button using its test ID
await page.getByTestId('handle-button').click();

// Locate and click the "My Addresses" menu item using its accessible role and name
await page.getByRole('menuitem', { name: 'My Addresses' }).click();

// Locate the "My Addresses" iframe and click the "Add New Address" button inside it
await page.locator('iframe[title="My Addresses"]').contentFrame().getByRole('button', { name: 'Add New Address' }).click();

// Locate the (Add New Address) form iframe using its XPath and access its content
const iframeContent = page.frameLocator('div[id^="tpapopup-"][id*="TPASection"] > iframe');

await page.waitForTimeout(2000);

// Fill in first name field
await iframeContent.getByRole('textbox', { name: /First name/i }).fill('Fahd');

// Fill in last name field
await iframeContent.getByRole('textbox', { name: '* Last name' }).fill('El-Shaikh');

// Fill in the company name field
await iframeContent.getByRole('textbox', { name: 'Company name' }).fill('Testing');

// Fill in the Address field
await iframeContent.getByRole('textbox', { name: 'Address', exact: true }).fill('Cairo, Egypt');

// Press Tab to move focus away from the Address field and trigger validation
await iframeContent.getByRole('textbox', { name: 'Address', exact: true }).press('Tab');

// Fill in the Address line 2 field
await iframeContent.getByRole('textbox', { name: 'Address - line' }).fill('Floor 4,');

// Fill in the Caity field
await iframeContent.getByRole('textbox', { name: 'City' }).fill('Cairo');

// Open the country dropdown list 
await iframeContent.getByRole('img').nth(1).click();

// Select Egypt from the country list
await iframeContent.getByText('Egypt', { exact: true }).click();

// Open the reason drop down list 
await iframeContent.locator('.URYjH.subdivisionInput > ._26YWk > div > div > ._14IpW > ._3VUP4 > .l7MsA > ._1utFe').click();

// Select the Cairo from the reason drop down list
await iframeContent.getByText('Cairo', { exact: true }).click();

// Filling the ZIP code
await iframeContent.getByRole('textbox', { name: 'Zip / Postal code' }).fill('25000');

// Filling the phone field
await iframeContent.getByRole('textbox', { name: 'Phone' }).fill('0533445566');

// press the Add Address button 
await iframeContent.getByRole('button', { name: 'Add Address and close dialog' }).click();

//==========================================================================================

// Edit section
// Locate the My Addresses iframe (After Save The Address) using xpath containing the Edit button
let savedAddressBodyIframe = page.frameLocator(
  'xpath=/html/body/div[1]/div/div[3]/div/main/div/div/div/div[2]/div/div/div/section/div[2]/div/div/iframe');

// Click the Edit button 
await savedAddressBodyIframe.getByRole('button', { name: 'Edit' }).click();  

// Locate the iframe (After Open The Edit pop-up) using its XPath and access the iframe content (First Name)
const editAddressFrame = page
  .locator('iframe[name^="tpapopup-"][name*="TPASection"]:visible').last().contentFrame();

// Locate the First name field by its ID and replace "Fahd" with "Hazem"
await editAddressFrame.getByRole('textbox', { name: '* First name' }).clear();
await editAddressFrame.getByRole('textbox', { name: '* First name' }).fill('Hazem');

// Press tab to exist out side the first name field
await editAddressFrame.getByRole('textbox', { name: '* First name' }).press('Tab');

// Press Update address button to save the modification
await editAddressFrame.getByRole('button', { name: 'Update Address and close' }).click();


// Get "My Addresses" iframe using its XPath
savedAddressBodyIframe = page.locator('xpath=/html/body/div[1]/div/div[3]/div/main/div/div/div/div[2]/div/div/div/section/div[2]/div/div/iframe');

// Define the expected address exactly as it appears
const expectedAddress = `
Hazem El-Shaikh
Testing
Cairo, Egypt,
Floor 4,
Cairo,
25000
Egypt
0533445566
`;

// Locate the address element inside the iframe (Get the updated value of the address values)
const UpdatedAddress = savedAddressBodyIframe.contentFrame().locator('address[data-hook="formatted-address"]');

// Assert that the updated first name in the saved address is visible
await expect(UpdatedAddress).toContainText(expectedAddress);

  // Display a success message after the login verification passes
console.log('Test passed: Add New Address and modify it TC was successful.');

  // Pause the script for dubugging purposes
  // await page.pause()
});
