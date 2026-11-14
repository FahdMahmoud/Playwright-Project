# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 101-Website\3.2- PurchaseUsingXpath.spec.js >> E2E Purchase Flow with Xpath Locator
- Location: tests\101-Website\3.2- PurchaseUsingXpath.spec.js:7:6

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  locator('//div[@data-slug="americano"]').locator('xpath=.//input[@aria-label="Quantity"]')
Expected: "2"
Received: "1"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" with timeout 5000ms
  - waiting for locator('//div[@data-slug="americano"]').locator('xpath=.//input[@aria-label="Quantity"]')
    14 × locator resolved to <input min="1" step="1" value="1" max="99999" type="number" aria-valuenow="1" aria-valuemin="1" role="spinbutton" aria-valuetext="1" aria-invalid="false" aria-label="Quantity" aria-valuemax="99999" class="s__1j9Jf1 has-custom-focus"/>
       - unexpected value "1"

```

```yaml
- spinbutton "Quantity": "1"
```

# Test source

```ts
  1   | import{test,expect} from '@playwright/test';
  2   | 
  3   | // Load the variables from the .env file into process.env
  4   | require('dotenv').config();
  5   | 
  6   | // Purchase flow using valid data in the payment screen
  7   | test.only('E2E Purchase Flow with Xpath Locator', async ({ page }) => {
  8   | 
  9   |   // Allow the complete test to run for a maximum of 90 seconds This controls the complete test:
  10  |   test.setTimeout(90000);
  11  | 
  12  |     // Set a large desktop viewport before opening the website
  13  |   await page.setViewportSize({
  14  |   width: 1366,
  15  |   height: 768
  16  |   });
  17  | 
  18  |   // Open the Testing 101 website and wait for the HTML document to load
  19  |   await page.goto('https://www.testing101.net/', {
  20  |     waitUntil: 'domcontentloaded',
  21  |     timeout: 30000
  22  |   });
  23  | 
  24  |   // Zoom the webpage out to approximately 80 percent
  25  |    await page.evaluate(() => {
  26  |   document.documentElement.style.zoom = '80%';
  27  |   });
  28  |  
  29  |   await page.waitForTimeout(3000);
  30  | 
  31  |    // Locate and hover over the "Automation" link using its its attribute value "XPath ID"
  32  |    const linkAutomation = page.locator('xpath=//p[@id="comp-jy5vlzj82label"]');
  33  |    await linkAutomation.hover();
  34  | 
  35  |    await page.waitForTimeout(3000);
  36  | 
  37  |    // Locate and click the "Shop" link using its attribute value "XPath ID" 
  38  |    const linkShop = page.locator('xpath=//p[@id="comp-jy5vlzj8moreContainer4label"]');
  39  |    await linkShop.click();
  40  | 
  41  |    // Locate and click the "Sorting" link using its accessible role and name
  42  |    const linkSorting = page.locator('xpath=//span[text()="Sorting"]');
  43  |    await linkSorting.click();
  44  | 
  45  |    // Wait until the Sorting page finishes loading
  46  | await page.waitForLoadState('domcontentloaded');
  47  | 
  48  | // Apply 80 percent zoom to the Sorting page
  49  | await page.evaluate(() => {
  50  |   document.documentElement.style.zoom = '80%';
  51  | });
  52  | 
  53  |    await page.waitForTimeout(3000);
  54  | 
  55  |    // Locate the Americano product using its xpath locator
  56  |    const americanoProduct = page.locator('xpath=//div[@data-slug="americano"]');
  57  | 
  58  |    // Scroll the Americano product into the visible viewport
  59  |    await americanoProduct.scrollIntoViewIfNeeded();
  60  | 
  61  |    // Verify that the Americano product is visible
  62  |    await expect(americanoProduct).toBeVisible();
  63  |  
  64  |    // Locate the price part inside the Americano product using a relative XPath
  65  |    const americanoPriceElement = americanoProduct.locator('xpath=//span[@class="cfpn1d"]');
  66  | 
  67  |    // Retrieve the displayed price text of one Americano item
  68  |    const americanoPriceText = await americanoPriceElement.textContent();
  69  | 
  70  |    // Convert the item price text into a numeric value by removing currency symbols and other text
  71  |    const americanoPrice = Number(americanoPriceText.replace(/[^0-9.]/g, ''));
  72  | 
  73  |    // Click the Increment button to increase the quantity from 1 to 2  "//Parent//Child" xpath locator
  74  |    // However we store the value of the parent in a constant earlier "americanoProduct" so we wrote the const "parent" + child
  75  |    // xpath=//div[@data-slug="americano"]//button[@class="sIFdXIM sj_echW sU_qbtH has-custom-focus"]'
  76  |    // Locate the Increment button specifically inside the Americano product
  77  | 
  78  |    const buttonAmrIncrement = americanoProduct.locator('xpath=.//button[@name="increment"]');
  79  |    
  80  |    // Scroll the Increment button into the visible viewport
  81  |    await buttonAmrIncrement.scrollIntoViewIfNeeded();
  82  | 
  83  |    // Verify that the Increment button is visible and enabled
  84  |    await expect(buttonAmrIncrement).toBeVisible();
  85  | 
  86  |    await buttonAmrIncrement.click();
  87  | 
  88  |    // Locate the product Quantaty using its XPath (//Parent//Child)
  89  |    const americanoQuantityField = americanoProduct.locator('xpath=.//input[@aria-label="Quantity"]');
  90  | 
  91  |    await page.waitForTimeout(4000);
  92  | 
  93  |   // Retrieve the current product quantity
  94  |    const currentAmricanoQuantity = await americanoQuantityField.inputValue();
  95  | 
  96  |    // Verify that the product quantity becomes 2 after clicking Increment
> 97  |    await expect(americanoQuantityField).toHaveValue('2');
      |                                         ^ Error: expect(locator).toHaveValue(expected) failed
  98  | 
  99  |    // Display the current product quantity in the terminal after the 1st increment (Q=2)
  100 |    console.log('Current selected item count after first increment:',currentAmricanoQuantity);
  101 | 
  102 |    // Locate the Americano product group and click the "Add to Cart" button from the main menu
  103 |    const buttonAddToCartAmricano = americanoProduct.locator('xpath=//span[text()="Add to Cart"]');
  104 |    await buttonAddToCartAmricano.waitFor({state: 'visible'});
  105 |    await buttonAddToCartAmricano.click();
  106 | 
  107 |    //We recommend adding .waitFor() when navigating between web pages or when an element requires time to load 
  108 |    //before it can be interacted with. This ensures that the script waits for the page or element to be fully ready, 
  109 |    //preventing errors caused by trying to interact with elements that haven't loaded yet.
  110 |    
  111 | // Locate the visible Add one button using its stable accessible label
  112 | const buttonAddOne = page.getByLabel('Add one').filter({visible: true});
  113 | // Locate the Add one button in the side cart (parent//child) xpath
  114 | //const buttonAddOne = page.locator('xpath=//div[@id="Containercomp-m5f5th0k"]//button[@class="sLDRF0W spMvptW sdvFj_v has-custom-focus"]');
  115 | 
  116 | // Verify that the Add one button is visible
  117 | await expect(buttonAddOne).toBeVisible({timeout: 10000});
  118 | 
  119 | // Scroll the Add one button into the visible area
  120 | await buttonAddOne.scrollIntoViewIfNeeded();
  121 | 
  122 | // Verify that the Add one button is visible
  123 | await expect(buttonAddOne).toBeVisible();
  124 | 
  125 | // Click the Add one button in the cart side menu to increase the cart quantity from 2 to 3
  126 | await buttonAddOne.click();
  127 | 
  128 | // Locate the cart quantity field in the side cart
  129 | const sideCartQuantityField = page.locator ('xpath=//input[@aria-label="Choose quantity"]');
  130 | 
  131 | // Verify that the quantity becomes 3
  132 | await expect(sideCartQuantityField).toHaveValue('3');
  133 | 
  134 | // Retrieve the selected cart quantity as text
  135 | const selectedQuantityText = await sideCartQuantityField.inputValue();
  136 | 
  137 | // Convert the selected cart quantity "side menu" into a number
  138 | const selectedQuantity = Number(selectedQuantityText);
  139 | 
  140 | // Display the current product quantity in the terminal after the 2nd increment (Q=3)
  141 | console.log('Current selected item count after second increment from cart side increment:',selectedQuantity);
  142 | 
  143 | // Calculate the expected total price using the item price and selected quantity
  144 | const expectedCartTotalPrice = americanoPrice * selectedQuantity;
  145 | 
  146 | // Display the calculated expected cart total
  147 | console.log('Expected cart total price:',expectedCartTotalPrice.toFixed(2));
  148 | 
  149 | // Locate the displayed total price in the cart side menue
  150 | const totalItemsPriceLocator = page.locator('xpath=//div[@class="OoDGxd"]');
  151 | 
  152 | // Wait until the displayed cart total is recalculated to the expected value
  153 | await expect.poll(async () => {
  154 |   // Retrieve the latest displayed cart total
  155 |   const totalItemsPriceText =
  156 |     await totalItemsPriceLocator.textContent();
  157 | 
  158 |   // Convert the latest displayed cart total into a number
  159 |   return Number(
  160 |     totalItemsPriceText.replace(/[^0-9.]/g, '')
  161 |   );
  162 |   },
  163 |   {
  164 |     // Display a clear message if the cart total is incorrect
  165 |     message: `Expected cart total to become US$${expectedCartTotalPrice.toFixed(2)}`,
  166 |   // Allow up to 10 seconds for the cart total to update
  167 |     timeout: 10000
  168 |   }
  169 | ).toBeCloseTo(expectedCartTotalPrice, 2);
  170 | 
  171 | // Retrieve the updated displayed cart total
  172 | const totalItemsPriceText =
  173 |   await totalItemsPriceLocator.textContent();
  174 | 
  175 | // Convert the updated displayed cart total into a number
  176 | const sideTotalItemsPrice = Number(
  177 |   totalItemsPriceText.replace(/[^0-9.]/g, '')
  178 | );
  179 | 
  180 | // Display the actual updated cart total
  181 | console.log('Displayed cart total price:',sideTotalItemsPrice.toFixed(2));
  182 | 
  183 | 
  184 | // Assertion
  185 | 
  186 | // Verify that the displayed cart total equals the item price multiplied by the selected quantity checks precision to two decimal places
  187 | // Explicitly assert that the displayed cart total equals the expected total
  188 | expect(expectedCartTotalPrice).toBeCloseTo(sideTotalItemsPrice, 2);
  189 | 
  190 | // Locate and click the View Cart button in the side menu to proceed to the cart page
  191 | const buttonViewCart = page.locator('xpath=//div[@class="swz4Kl_"]');
  192 | await buttonViewCart.click();
  193 | 
  194 | await page.waitForTimeout(2000);
  195 | 
  196 | // Assertion on the cart page that the total amount and quantity equal the values appear in the previous page
  197 | 
```