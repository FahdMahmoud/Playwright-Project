import{test,expect} from '@playwright/test';
import {URLs} from '../../Common/Urls';

// Load the variables from the .env file into process.env
import dotenv from 'dotenv';
dotenv.config();

 // import the login class to the test file
 import {pageHome} from '../../PageObjects/LoginPageLocator';

  // Read all required data from the "pageHome" class to use them in our TCs
  
 // Read all required data from the "Env" file to be use them in our TCs

  // Read the Valid email from the .env file
  const validEmail = process.env.Login_Valid_EMAIL;

  // Read the Invalid email from the .env file
  const invalidEmail = process.env.Login_Invalid_EMAIL;

  // Read the Non-existing email from the .env file
  const nonExistEmail = process.env.Login_Non_Exist_EMAIL;

  // Read the Valid password from the .env file
  // const CAN'T be reassign once it initialized
  const validPassword = process.env.LOGIN_PASSWORD;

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

 // 1- Login with Valid credentials (Email/Password)
 test('Login with Valid credentials', async ({ page }) => {

  // Create an instance of the homePage class to deal with its contents
  const homePage = new pageHome(page);

 // Allow the complete test to run for a maximum of 90 seconds This controls the complete test:
 test.setTimeout(90000);

 // Navigate to the home page using the URL class that contains static values that is why we didn't create an instant of the class
 await page.goto(URLs.pageLinkHomePage );

  // Stop the test with a clear message if the password is missing
  if (!validPassword) {throw new Error('Login_Valid_PASSWORD is not defined in the .env file');}

  // Stop the test with a clear message if the valid email is missing in env file
  if (!validEmail) {throw new Error('Login_Valid_Email is not defined in the .env file');}

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click();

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

  // Assertion: Check if "fahd.tiger202" account menu is visable after login
  await expect(page.locator(homePage.myAccountButton)).toBeVisible();

  // Display a success message after the login verification passes
  console.log('Test passed: Login with valid creadentials TC is Passed.');
    
});

// 2- Login with empty fields (Email/Password)

test('Login With Empty Fields', async ({ page }) => {

  // Create an instance of the homePage class to deal with its contents
  const homePage = new pageHome(page);

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

  // Add 3 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click();

  // Initalize a const to hold the Login locator from the "pageHome" class
  const loginButton = page.locator(homePage.buttonLogin);

  // Click the Login button after filling in the E/P
  await loginButton.click();

 // Verify that the "Email cannot be blank" error message is visible
 await expect(page.locator(homePage.msgBlankEmail)).toBeVisible({ timeout: 10000 });

// Verify that the password validation message starting with "Make sure you enter a Password" is visible
await expect(page.locator(homePage.msgBlankPassword)).toBeVisible();

  // Display a success message after the login verification passes
console.log('Test passed: Login With Empty Fields TC is Passed.');

});

// 3- Login with (empty Email/ valid Password) 

test('Login With Empty Email and Correct Password', async ({ page }) => {

 // Create an instance of the homePage class to deal with its contents
 const homePage = new pageHome(page);

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

 // Stop the test with a clear message if the password is missing
 if (!validPassword) {throw new Error('Login_Valid_PASSWORD is not defined in the .env file');}

 // Add 3 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click();

  // Initalize a const to hold the password locator from the "pageHome" class
  const passwordField = page.locator(homePage.inputPasswordField);

  // Wait until the Password field is visible and editable before entering data
  await expect(passwordField).toBeEditable({ timeout: 10000 });

  // Enter the password obtained from the environment variable
  await passwordField.fill(validPassword);

  // Initalize a const to hold the Login locator from the "pageHome" class
  const loginButton = page.locator(homePage.buttonLogin);

  // Click the Login button after filling in the E/P
  await loginButton.click();

  // Verify that the "Email cannot be blank" error message is visible
  await expect(page.locator(homePage.msgBlankEmail)).toBeVisible();

  // Verify that the password error message is not visible because a password was entered
  await expect(page.locator(homePage.msgBlankPassword)).not.toBeVisible({ timeout: 10000});

  // Display a success message after the login verification passes
  console.log('Test passed: Login With Empty Email TC is Passed.');

});

// 4- Login with (correct Email/ empty Password) 

test('Login With Empty Password and correct email', async ({ page }) => {

  // Create an instance of the homePage class to deal with its contents
  const homePage = new pageHome(page);

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

  // Stop the test with a clear message if the valid email is missing in env file
  if (!validEmail) {throw new Error('Login_Valid_Email is not defined in the .env file');}

  // Add 3 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  await page.waitForTimeout(2000);

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click();

  // Initalize a const to hold the email field locator from the "pageHome" class
  const emailField = page.locator(homePage.inputEmailField);

  // Wait until the Email field is visible and editable before entering data
  await expect(emailField).toBeEditable({timeout: 10000 });

  // Enter the email that obtained from the environment variable
  await emailField.fill(validEmail);

  // Initalize a const to hold the Login locator from the "pageHome" class
  const loginButton = page.locator(homePage.buttonLogin);

  // Click the Login button after filling in the E/P
  await loginButton.click();

  await page.waitForTimeout(3000);

  // Verify that the email error message is not visible because the email was entered
  await expect(page.locator(homePage.msgBlankEmail)).not.toBeVisible();

  // Verify that the password error message is visible
  await expect(page.locator(homePage.msgBlankPassword)).toBeVisible({timeout: 10000 });

  // Display a success message after the login verification passes
  console.log('Test passed: Login With valid Email and blank password TC is Passed.');

});

// 5- Login with (Invalid Email/ Correct Password) 

test('Login With invalid email and valid Password', async ({ page }) => {

  // Create an instance of the homePage class to deal with its contents
  const homePage = new pageHome(page);

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

  // Stop the test with a clear message if the password is missing
  if (!validPassword) {throw new Error('Login_PASSWORD is not defined in the .env file');}

  // Add 3 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click();

  // Initalize a const to hold the email field locator from the "pageHome" class
  const emailField = page.locator(homePage.inputEmailField);

  // Wait until the Email field is visible and editable before entering data
  await expect(emailField).toBeEditable({ timeout: 10000 });

  // Enter the invalid email that obtained from the environment variable
  await emailField.fill(invalidEmail);

  // Initalize a const to hold the password locator from the "pageHome" class
  const passwordField = page.locator(homePage.inputPasswordField);

  // Wait until the Password field is visible and editable before entering data
  await expect(passwordField).toBeEditable({ timeout: 10000 });

  // Enter the password obtained from the environment variable
  await passwordField.fill(validPassword);

  // Initalize a const to hold the Login locator from the "pageHome" class
  const loginButton = page.locator(homePage.buttonLogin);

  // Click the Login button after filling in the E/P
  await loginButton.click();

  await page.waitForTimeout(2000);

  // Verify that the invalid email error message is visible 
  await expect(page.locator(homePage.msgInvalidEmail)).toBeVisible({timeout:10000});

  // Verify that the password error message is not visible because the password was entered
  await expect(page.locator(homePage.msgBlankPassword)).not.toBeVisible();

  // Display a success message after the login verification passes
  console.log('Test passed: Login With invalid Email and valid password TC is Passed.');

  });

  // 6- Login with (Valid Email/ InCorrect Password) 

test('Login With valid email and invalid Password', async ({ page }) => {

  // Create an instance of the homePage class to deal with its contents
  const homePage = new pageHome(page);

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

  // Stop the test with a clear message if the valid email is missing in env file
  if (!validEmail) {throw new Error('Login_Valid_Email is not defined in the .env file');}

  // Stop the test with a clear message if the password is missing
  if (!invalidPassword) {throw new Error('Login_PASSWORD is not defined in the .env file');}

  // Add 3 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click();

  // Initalize a const to hold the email field locator from the "pageHome" class
  const emailField = page.locator(homePage.inputEmailField);

  // Wait until the Email field is visible and editable before entering data
  await expect(emailField).toBeEditable({ timeout: 10000 });

  // Enter the valid email that obtained from the environment variable
  await emailField.fill(validEmail);

  // Initalize a const to hold the password locator from the "pageHome" class
  const passwordField = page.locator(homePage.inputPasswordField);

  // Wait until the Password field is visible and editable before entering data
  await expect(passwordField).toBeEditable({ timeout: 10000 });

  // Enter the password obtained from the environment variable
  await passwordField.fill(invalidPassword);

  // Initalize a const to hold the Login locator from the "pageHome" class
  const loginButton = page.locator(homePage.buttonLogin);

  // Click the Login button after filling in the E/P
  await loginButton.click();

  // Verify that the invalid email error message is not visible because the valid email was entered
  await expect(page.locator(homePage.msgInvalidEmail)).not.toBeVisible();

  await page.waitForTimeout(2000);

  // Verify that the blank email error message is not visible because the valid email was entered
  await expect(page.locator(homePage.msgBlankEmail)).not.toBeVisible({ timeout: 10000 });

  // Verify that the non exist email error message is not visible because the valid email was entered
  // await expect(page.locator(homePage.msgNonExistEmail)).not.toBeVisible();

  // Verify that the invalid password error message is visible 
  await expect(page.locator(homePage.msgInvalidPassword)).toBeVisible();

  // Display a success message after the login verification passes
  console.log('Test passed: Login With valid Email and invalid password TC is Passed.');

  });

  // 7- Login with (Non exist Email/ Correct Password) 

  test('Login With Non exist email and valid Password', async ({ page }) => {

  // Create an instance of the homePage class to deal with its contents
  const homePage = new pageHome(page);

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

  // Stop the test with a clear message if the password is missing
  if (!NonExistEmail) {throw new Error('Login_non-Exist_Email is not defined in the .env file');}

  // Stop the test with a clear message if the password is missing
  if (!validPassword) {throw new Error('Login_Valid_PASSWORD is not defined in the .env file');}

  // Add 3 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Locate and click the Log In link in the home page (POM)
  await page.locator(homePage.linkLoginHomePage).click();

  // Locate and click the Login link on the Sign Up page 
  await page.locator(homePage.linkLoginSignUpPage).click();

  // Initalize a const to hold the email field locator from the "pageHome" class
  const emailField = page.locator(homePage.inputEmailField);

  // Wait until the Email field is visible and editable before entering data
  await expect(emailField).toBeEditable({ timeout: 10000 });

  // Enter the valid email that obtained from the environment variable
  await emailField.fill(nonExistEmail);

  // Initalize a const to hold the password locator from the "pageHome" class
  const passwordField = page.locator(homePage.inputPasswordField);

  // Wait until the Password field is visible and editable before entering data
  await expect(passwordField).toBeEditable({ timeout: 10000 });

  // Enter the password obtained from the environment variable
  await passwordField.fill(validPassword);

  // Initalize a const to hold the Login locator from the "pageHome" class
  const loginButton = page.locator(homePage.buttonLogin);

  // Click the Login button after filling in the E/P
  await loginButton.click();

  // Verify that the invalid email error message is not visible because the valid email was entered
  await expect(page.locator(homePage.msgInvalidEmail)).not.toBeVisible();

  // Verify that the blank email error message is not visible because the valid email was entered
  await expect(page.locator(homePage.msgBlankEmail)).not.toBeVisible();

  await page.waitForTimeout(2000);
  
  // Verify that the non exist email error message is visible because the Non exist email was entered
   await expect(page.locator(homePage.msgNonExistEmail)).toBeVisible({ timeout: 10000 });

  // Verify that the invalid password error message is not visible because the valid password was entered
  await expect(page.locator(homePage.msgInvalidPassword)).not.toBeVisible();

  // Display a success message after the login verification passes
  console.log('Test passed: Login With Non exist Email and valid password TC is Passed.');

  });



