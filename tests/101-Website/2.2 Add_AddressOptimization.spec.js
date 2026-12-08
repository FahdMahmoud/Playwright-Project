import{test,expect} from '@playwright/test';
import {URLs} from '../../Common/Urls';

// Load the variables from the .env file into process.env
import dotenv from 'dotenv';
dotenv.config();

 // import the login class to the test file
 import {pageHome} from '../../PageObjects/LoginPageLocator';

 // import the pageMyAccount class to the test file
 import {pageMyAccount} from '../../PageObjects/PageMyAccount';
 import { testData } from '../../PageObjects/TestData';

// Read all required data from the "pageHome" class to use them in our TCs
  
 // Read all required data from the "Env" file to be use them in our TCs

  // Read the Valid email from the .env file
  const validEmail = process.env.Login_Valid_EMAIL;

  // Read the Valid password from the .env file
  // const CAN'T be reassign once it initialized
  const validPassword = process.env.LOGIN_PASSWORD;
/*
  // Read the Invalid email from the .env file
  const invalidEmail = process.env.Login_Invalid_EMAIL;

  // Read the Non-existing email from the .env file
  const nonExistEmail = process.env.Login_Non_Exist_EMAIL;

  // Read the Valid password from the .env file
  const invalidPassword = process.env.Login_Invalid_PASSWORD;

  // Read the First name from the .env file
  const firstName = process.env.First_Name;

  // Read the Last name from the .env file
  const lastName = process.env.Last_Name;

  // Read the Valid Phone from the .env file
  const validPhone = process.env.Valid_Phone;

  // Read the Valid Phone from the .env file
  const invalidPhone = process.env.Invalid_Phone;

  // Read the Valid Phone from the .env file
  const zipCode = process.env.Zip_Code;

    // Read the Non exist Email from the .env file
  const NonExistEmail = process.env.Login_Non_Exist_EMAIL;
*/

//  Add my address (Optimization using POM)
 test.only('Add my address (Optimization using POM)', async ({ page }) => {

  // Allow the complete test to run for a maximum of 90 seconds This controls the complete test:
  test.setTimeout(90000);

  // Set a large desktop viewport before opening the website
  await page.setViewportSize({
  width: 1366,
  height: 768
  });

  // Create an instance of the homePage class to deal with its contents 
  // which inside (LoginPageLocator) js file
  const homePage = new pageHome(page);

  // Create an instance of the pageMyAccount class to deal with its contents 
  // which inside (PageMyAccount) js file
  const myAccountPage = new pageMyAccount(page);

 // Navigate to the home page using the URL class that contains static values that is why we didn't create an instant of the class
 await page.goto(URLs.pageLinkHomePage, {waitUntil: 'domcontentloaded',timeout: 30000});

  // Stop the test with a clear message if the password is missing
  if (!validPassword) {throw new Error('Login_Valid_PASSWORD is not defined in the .env file');}

  // Stop the test with a clear message if the valid email is missing in env file
  if (!validEmail) {throw new Error('Login_Valid_Email is not defined in the .env file');}

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

    await page.waitForTimeout(3000);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  // Wait until the login-switch button becomes visible
 await expect(page.locator(homePage.linkLoginSignUpPage))
.toBeVisible({ timeout: 10000 });

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click({ timeout: 10000 });

  // Initalize a const to hold the email field locator from the "pageHome" class
  const emailField = page.locator(homePage.inputEmailField);

  // Wait until the Email field is visible and editable before entering data
  await expect(emailField).toBeEditable({ timeout: 10000 });

  // Enter the email that obtained from the environment variable
  await emailField.fill(validEmail);

  // Initalize a const to hold the password field locator from the "pageHome" class
  const passwordField = page.locator(homePage.inputPasswordField);

  // Wait until the Password field is visible and editable before entering data
  await expect(passwordField).toBeEditable({ timeout: 10000 });

  // Enter the password that obtained from the environment variable
  await passwordField.fill(validPassword);

  // Initalize a const to hold the login button locator from the "pageHome" class
  const loginButton = page.locator(homePage.buttonLogin);

  // Click the Login button after filling in the E/P
  await loginButton.click();

  // Create a const to hold the my account button locator
  const buttonMyAccount = page.locator(homePage.myAccountButton);

  // Assertion: Check if "fahd.tiger202" account menu is visable after login
  await expect(buttonMyAccount).toBeVisible({timeout: 10000 });

  // click the my account button
  await buttonMyAccount.click();

  await page.waitForTimeout(2000);

  // create a cont to hold the my address button locator
  const buttonMyAddress = page.locator(myAccountPage.linkMyAddress);

  // click the my address button from the account menue 
  await buttonMyAddress.click();
  
  // create a cont to hold the add new address button locator
  // frameLocator method allow us to target specific iframe that contains the add new address button
  const buttonAddNewAddress = page.frameLocator(myAccountPage.IframeMyAddress).locator(myAccountPage.buttonAddNewAddress);

  // Scroll the iframe itself into view first
  await page.locator(myAccountPage.IframeMyAddress).scrollIntoViewIfNeeded();

  // Wait until the Add New Address button is visible
  await expect(buttonAddNewAddress).toBeVisible({timeout: 20000});

  // click the add new address button from the my address page
  // Force the click when another element intercepts pointer events
  await buttonAddNewAddress.click();

  // Wait until the Add New Address iframe becomes visible
  await expect(page.locator(myAccountPage.iframeAddNewAddress)).toBeVisible({ timeout: 20000 });

  // create a cont to hold the first name field locator
  const inputFirstName = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputFirstNmae);

  // Fill in the first name
  await inputFirstName.fill(testData.ValidCustomerDetails.firstName);

  // create a cont to hold the last name field locator
  const inputLirstName = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputLirstNmae);

  // Fill in the first name
  await inputLirstName.fill(testData.ValidCustomerDetails.lastName); 

  // create a cont to hold the Address field locator
  const inputAddress = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputAddressLine1);

  // Fill in the Address
  await inputAddress.fill(testData.ValidCustomerDetails.address);

  // create a cont to hold the City field locator
  const inputCity = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputCity);

  // Fill in the Company name
  await inputCity.fill(testData.ValidCustomerDetails.city);

  // create a cont to hold the Company name field locator
  const inputCompanyName = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputCompanyname);

  // Fill in the Company name
  await inputCompanyName.fill(testData.ValidCustomerDetails.companyName);

  // create a cont to hold the country dropdown list locator
  const dropdownCountry = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.dropdownCountry);

  // click the country dropdown to open it 
  await dropdownCountry.click();

  // create const to hold the selected option "Egypt" from the dropdown list 
  const dropdownOptionCountry = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.dropdownOptionEgypt);

  // select egypt from the dropdown menu
  await dropdownOptionCountry.click();

  // create a cont to hold the region dropdown list locator
  const dropdownRegion = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.dropdownRegion);

  // click the region dropdown to open it 
  await dropdownRegion.click();

  // create const to hold the selected option "Egypt" from the dropdown list 
  const dropdownOptionRegion = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.dropdownOptionCairo);

  // select cairo from the dropdown menu
  await dropdownOptionRegion.click();

  // create a cont to hold the zipcode locator
  const inputZioCode = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputZipCode);

  // Fill in the zip code from the test data class
  await inputZioCode.fill(testData.ValidCustomerDetails.zipCode);

  // create a cont to hold the phone locator
  const inputPhone = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputPhone);

  // Fill in the zip code from the test data class
  await inputPhone.fill(testData.ValidCustomerDetails.phone);

  // create a cont to hold the checkbox locator "set defualt address"
  const checkbocDefualtAddress = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.checkBox);

  // click the checkbox
  await checkbocDefualtAddress.click();
  
  // create a cont to hold the checkbox locator "set defualt address"
  const buttonAddAddress = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.buttonAddAddress);

  // click the checkbox
  await buttonAddAddress.click();

  await page.pause();
//==========================================================================================

// Edit section
// Locate the My Addresses iframe (After Save The Address) using xpath containing the Edit button
//let savedAddressBodyIframe = page.frameLocator(
//'xpath=/html/body/div[1]/div/div[3]/div/main/div/div/div/div[2]/div/div/div/section/div[2]/div/div/iframe');

  //IframeMyAddress = "xpath=//*[@id='TPASection_ltbvfhho']/iframe";

// create a cont to hold the Edit address button locator
const buttonEditAddress = page.frameLocator(myAccountPage.IframeMyAddress).locator(myAccountPage.buttonEditAddress);

// Wait until the Edit button becomes visible
await expect(buttonEditAddress).toBeVisible({timeout: 15000});

// Scroll the Edit button into view
await buttonEditAddress.scrollIntoViewIfNeeded();

// Click the Edit button 
await buttonEditAddress.click();  

// Locate the iframe (After Open The Edit pop-up) using its XPath and access the iframe content (First Name)
//const editAddressFrame = page
  //.locator('iframe[name^="tpapopup-"][name*="TPASection"]:visible').last().contentFrame();

// Locate the First name field inside the ifram then clear the value then replace "Fahd" with "Hazem"
await page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputFirstNmae).clear();

await page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputFirstNmae).fill(testData.ValidCustomerDetails.updatedFirstNmae);

// Press tab to exist out side the first name field
await page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.inputFirstNmae).press('Tab');

// create a cont to hold the update address button locator
const buttonUpdateAddress = page.frameLocator(myAccountPage.iframeAddNewAddress).locator(myAccountPage.buttonUpdateAddress);

// Press Update address button to save the modification
await buttonUpdateAddress.click();


// Get "My Addresses" iframe using its XPath
// savedAddressBodyIframe = page.locator('xpath=/html/body/div[1]/div/div[3]/div/main/div/div/div/div[2]/div/div/div/section/div[2]/div/div/iframe');

// Define the expected address exactly as it appears one block "1st soluation"
const expectedAddress = `
Hazem Elshaikh
Testing
Haram-Giza,
Cairo,
9999
Egypt
0533445566
`;

// Locate the address element inside the iframe (Get the updated value of the address values)
const UpdatedAddress = page.frameLocator(myAccountPage.IframeMyAddress).locator(myAccountPage.sectionAddress); ;

// Assert that the updated first name in the saved address is visible "2nd soluation"
/*
await expect(UpdatedAddress).toContainText('Hazem Elshaikh');
await expect(UpdatedAddress).toContainText('Testing');
await expect(UpdatedAddress).toContainText('Haram-Giza');
await expect(UpdatedAddress).toContainText('Cairo');
await expect(UpdatedAddress).toContainText('9999');
await expect(UpdatedAddress).toContainText('Egypt');
await expect(UpdatedAddress).toContainText('0533445566');
*/
await expect(UpdatedAddress).toContainText(expectedAddress);

  // Display a success message after the login verification passes
console.log('Test passed: Add New Address and modify it TC was successful.');

  // Pause the script for dubugging purposes
   await page.pause()


  });
