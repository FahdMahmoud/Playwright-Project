import{test,expect} from '@playwright/test';

import {URLs} from '../../Common/Urls';

// Login with Valid credentials (Email/Password)
test('Xpath playwright Locators', async ({ page }) => {

  // Open the website
  await page.goto(URLs.pageLinkPlaywrightLocators);

  // Add 5 Sec of wait to ensure that the web page loads
  await page.waitForTimeout(3000);

  // Verify that the page title contains "Testing 101"
  await expect(page).toHaveTitle(/Testing 101/i);

  // Xpath Locators 

  /*
  The locator method in Playwright is a powerful tool for interacting 
  with elements on a web page. It allows you to target specific elements 
  based on various criteria such as an ID, class name, tag name, xpath expression
  */
  
  // Locate the First name input using its ID OR name attribute and fill it with "Fahd"
  await page.locator('xpath=//input[@id="input_comp-llcdvbb8" or @name="first-name"]').fill('Fahd');

  // Locate the Last name input using its ID OR name attribute and fill it with "Elshaikh"
  await page.locator('xpath=//input[@id="input_comp-llcdvbbd4" or @name="last-name"]').fill('Elshaikh');

  // 1st xpath selector is by using tag name. Uses the HTML tag name, 
  // (e.g., <div>, <a>, <input>) to locate elements.

  //  Locate the "Account Type" field using its tag name (it should be unique in the page)
  await page.locator('xpath=//select').click(); 

  // 5- using the xpath operators 

  // Locate and select the "Personal" option from the dropdown list using its XPath (attribute value AND text content) using the AND operator
  // we can change the div tag by * 
  await page.locator('xpath=//div[@class="O8hkKm" and text()="Personal"]').click();

  // 2nd xpath selector is by using tag attribute value.
  // Allows you to target elements that have specific attribute-value combinations.
  
  // Locate the T&C check box using attribute value
  //await page.locator('xpath=//input[@data-testid="input"]').click();

  // Locate the T&C check box using * instead of tag
   await page.locator('xpath=//*[@data-testid="input"]').click();

  // Locate the T&C text using "Xpath text content" and verify that the Terms and Conditions text is visible
   await expect(page.locator('xpath=//span[text()="I agree to the"]')).toBeVisible();

  //  Locate the T&C text using " * " and verify that the Terms and Conditions text is visible
   await expect(page.locator('xpath=//*[text()="I agree to the"]')).toBeVisible();

  // Locate the T&C text using " Contains " experation and verify that the Terms and Conditions text is visible
  await expect(page.locator('xpath=//*[contains(text(),"agree")]')).toBeVisible();
                                   //span[contains(text(),"agree")]

  // Display a success message after the Terms and Conditions assertion passes
  console.log('The Terms and Conditions text is visible.');

  // Locate the Terms and Conditions link using "Xpath text content"
  const termsLink = page.locator('xpath=//span[text()="terms & conditions"]');

   // Locate the T&C link using " * " and verify that the Terms and Conditions text is visible
   // -- ('xpath=//*[text()="terms & conditions"]');

  // Verify that the Terms and Conditions link is visible
  await expect(termsLink).toBeVisible();

  // Click the Terms and Conditions link in a new tab
const [termsPage] = await Promise.all([
  page.context().waitForEvent('page'),
  termsLink.click({ modifiers: ['Control'] })
]);

   await page.waitForTimeout(2000);

  // Display a success message after the Terms and Conditions assertion passes
  console.log('The Terms and Conditions link is visible and Clickable.');

  // Close the newly opened Terms and Conditions tab
  await termsPage.close();  

  // Return focus to the original Playwright Locators page
  await page.bringToFront();

  // Locate the Submit button using attribute value
  // await page.locator('xpath=//button[@data-testid="buttonElement"]').click();

  // Locate the Submit button using * instead of tag
  // await page.locator('xpath=//*[@data-testid="buttonElement"]').click();

  // Locate the Submit button using parent-child releation, button is the parent while span is the child
  await page.locator('xpath=//button//span[text()="Submit"]').click();

  // 3rd xpath selector is by using text content selector .
  // Allows you to locate elements based on their contained text. 
  // This is particularly useful when you want to find elements with 
  // specific text content, such as buttons, labels, headings, and links.

  // Locate the submit button using its text contenent "label"
  //span[text()="Submit"]

  // 4- (asterisk) is a wildcard character that represents any element node. 
  // It's used to select all elements regardless of their tag name.

});
