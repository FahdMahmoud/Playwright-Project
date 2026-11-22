const { test, expect } = require('@playwright/test');
// here we import the nesseccary function that allow us to run our tests

// Import keyword is used to bring in modules, classes, or specific elements from another file or module in JavaScript.
// Syntax compatable with require
const {URLs} = require ('../../Common/Urls'); 

// we can replace it by the following syntax
// import{test, expect} from '@playwright/test';

// 1st function "test" - It is a core function of Playwright that allows you to define and run test cases.

// 2nd function "expect" - It is responsible for making assertions in the test, 
// ensuring that the actions carried out have produced the anticipated outcome.

// Load the variables from the .env file into process.env
 require('dotenv').config();


// 1- Login with Valid credentials (Email/Password)

test('Login With Valid Credentials', async ({ page }) => {

  // Open the website
  // await page.goto('https://www.testing101.net/');

  // Specify the class name from where we are importing the URL and the static property name. POM
  await page.goto(URLs.pageLinkHomePage );

  // Read the Testing 101 password from the .env file
  // const CAN'T be reassign once it initialized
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
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

// Enter the email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(valid_email);

// Enter the password obtained from the environment variable
await page.getByRole('textbox', { name: 'Password' }).fill(password);

// Locate and click the Login button after filling in the E/P using its test ID
await page.getByTestId('buttonElement').click();

// Assertion: Check if "fahd.tiger202" account menu is visable after login
await expect(page.getByTestId('handle-button')).toBeVisible();

  // Capture a full-page screenshot
  /* await page.screenshot({path: 'screenshots/testing101-homepage.png',
    fullPage: true
  });*/

  // Display a success message after the login verification passes
  console.log('Test passed: Login with valid creadentials was successful.');

  // Pause the script for dubugging purposes
  // await page.pause()
});

// 2- Login with empty fields (Email/Password)

test('Login With Empty Fields', async ({ page }) => {

  // Open the website
  // await page.goto('https://www.testing101.net/');
  await page.goto(URLs.pageLinkHomePage);

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

// Locate and click the Login button after leaving the E/P empty using its test ID
await page.getByTestId('buttonElement').click();

// Verify that the "Email cannot be blank" error message is visible
await expect(page.getByText('Email cannot be blank')).toBeVisible();

// Verify that the password validation message starting with "Make sure you enter a Password" is visible
await expect(page.getByText('Make sure you enter a password.')).toBeVisible();

  // Display a success message after the login verification passes
console.log('Test passed: Login With Empty Fields TC is Passed.');

  // Pause the script for dubugging purposes
 // await page.pause()
});


// 3- Login with (empty Email/ valid Password) 

test('Login With Empty Email and Correct Password', async ({ page }) => {
  
  // The password was loaded previously in TC1

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

    // Read the Testing 101 password from the .env file
const password = process.env.LOGIN_PASSWORD;

// Stop the test with a clear message if the password is missing
if (!password) {
  throw new Error('Login_PASSWORD is not defined in the .env file');
}

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

 // Enter the password obtained from the environment variable
await page.getByRole('textbox', { name: 'Password' }).fill(password);

// Locate and click the Login button after filling in the Password using its test ID
await page.getByTestId('buttonElement').click();

// Verify that the "Email cannot be blank" error message is visible
await expect(page.getByText('Email cannot be blank')).toBeVisible();

// Verify that the password error message is not visible because a password was entered
await expect(page.getByText('Make sure you enter a password.')).not.toBeVisible();

  // Display a success message after the login verification passes
console.log('Test passed: Login With Empty Email TC is Passed.');

  // Pause the script for dubugging purposes
  //await page.pause()
});

// 4- Login with (correct Email/ empty Password) 

test('Login With Empty Password and correct email', async ({ page }) => {

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

  // Read the Testing 101 email from the .env file
 const valid_email = process.env.Login_Valid_EMAIL;

 // Stop the test with a clear message if the valid email is missing in env file
if (!valid_email) {
  throw new Error('Login_Valid_Email is not defined in the .env file');
}

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

 // Enter the email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(valid_email);

// Locate and click the Login button after leaving the password empty using its test ID
await page.getByTestId('buttonElement').click();

// Verify that the Email validation message starting with "Make sure you enter a Password" is visible
await expect(page.getByText('Make sure you enter a password.')).toBeVisible();


  // Display a success message after the login verification passes
  console.log('Test passed: Login With Empty Password TC is Passed.');

  // Pause the script for dubugging purposes
  // await page.pause()
});

// 5- Login with (invalid Email format - Correct Password) 

test('Login With Invalid Email format and correct Password', async ({ page }) => {

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

    // Read the Testing 101 password from the .env file
const password = process.env.LOGIN_PASSWORD;

    // Read the Testing 101 password from the .env file
const invalid_email = process.env.LOGIN_Invalid_EMAIL; 

// Stop the test with a clear message if the password is missing
if (!password) {
  throw new Error('Login_PASSWORD is not defined in the .env file');
}

// Stop the test with a clear message if the email is missing
if (!invalid_email) {
  throw new Error('Login_Invalid_EMAIL is not defined in the .env file');
}
  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

 // Enter the email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(invalid_email);

// Enter the password obtained from the environment variable
await page.getByRole('textbox', { name: 'Password' }).fill(password);

 await page.waitForTimeout(3000);

// Locate and click the Login button after leaving the password empty using its test ID
await page.getByTestId('buttonElement').click();

// Verify that the invalid-email error message is visible
//await expect(page.getByText('Double check your email and try again.')).toBeVisible();

// Verify that the invalid-email error message is visible using its test ID
await expect(page.getByTestId('siteMembers.inlineErrorMsg')).toHaveText('Double check your email and try again.');

// Display a success message after the login verification passes
console.log('Test passed: Login With Invalid Email TC is Passed.');

  // Pause the script for dubugging purposes
   // await page.pause()
});


// 6- Login with (Valid Email/ Incorrect Password) 

test('Login With Incorrect password and valid email', async ({ page }) => {

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

  // Read the Testing 101 password from the .env file
const invalid_password = process.env.Login_Invalid_PASSWORD;

// Read the Testing 101 email from the .env file
const valid_email = process.env.Login_Valid_EMAIL;

// Stop the test with a clear message if the password is missing
if (!invalid_password) {
  throw new Error('Login_Invalid_PASSWORD is not defined in the .env file');
}

// Stop the test with a clear message if the valid email is missing in env file
if (!valid_email) {
  throw new Error('Login_Valid_Email is not defined in the .env file');
}

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

// Enter the email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(valid_email);

// Enter the password obtained from the environment variable
await page.getByRole('textbox', { name: 'Password' }).fill(invalid_password);

// Locate and click the Login button after filling in the E/P using its test ID
await page.getByTestId('buttonElement').click();

await page.waitForTimeout(2000);

// Verify that the incorrect password error message is visible
await expect(page.getByText('Wrong email or password')).toBeVisible();

// Display a success message after the login verification passes
console.log('Test passed: Login With Wrong password TC is Passed.');

  // Pause the script for dubugging purposes
  // await page.pause()
});


// 7- Login with (Non-Exist Email / valid Password) 

test('Login With Non-Existent Email and correct Password', async ({ page }) => {

  // Open the website
  await page.goto(URLs.pageLinkHomePage);

    // Read the Testing 101 password from the .env file
const password = process.env.LOGIN_PASSWORD;

    // Read the Testing 101 password from the .env file
const non_exist_email = process.env.Login_Non_Exist_EMAIL; 

// Stop the test with a clear message if the password is missing
if (!password) {
  throw new Error('Login_PASSWORD is not defined in the .env file');
}

// Stop the test with a clear message if the email is missing
if (!non_exist_email) {
  throw new Error('Login_Non existent_EMAIL is not defined in the .env file');
}
  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(5000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

// Locate and click the Log In link using its test ID
 await page.getByTestId('handle-button').click();

// Locate and click the Login link on the Sign Up page using its test ID
 await page.getByTestId('signUp.switchToSignUp').click();

 // Enter the email address in the Email field
await page.getByRole('textbox', { name: 'Email' }).fill(non_exist_email);

// Enter the password obtained from the environment variable
await page.getByRole('textbox', { name: 'Password' }).fill(password);

// Locate and click the Login button after leaving the password empty using its test ID
await page.getByTestId('buttonElement').click();

// Verify that the invalid-email error message is visible
await expect(page.getByText("This email doesn't match any account. Try again.")).toBeVisible();

// Display a success message after the login verification passes
console.log('Test passed: Login With Non Existent Email TC is Passed.');
   
});