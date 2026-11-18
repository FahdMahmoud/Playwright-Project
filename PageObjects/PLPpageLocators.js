// This file will contain all the xpath locator that needed to interact with 
// the product landing page
// Now we need to build the class structure to do this we will do the following steps
/* 
 1. Define Class
 2. Set Up the Constructor
 3. Add Methods
 4. Export the Class 
 */
// This is the class name which related to the page or component it intract
// with, which clearly reflect the purpose of this class

// 1- define the class 
class pagePLP {

    // 2. Set Up the Constructor

    // constructor is a special JavaScript function in a class that is called when we create 
    // a new instance of the class, We set up the constructor to initialize the 
    // object with the necessary properties or values.
    // we need to define the XPath locators inside the constructor, 
    // which will allow us to access these elements for interactons
    
    constructor (page){
        this.page = page;
        // define the xpaths as properities here
        this.linkAutomation = "xpath=//p[@id='comp-jy5vlzj82label']";
        this.linkShop = "xpath=//p[@id='comp-jy5vlzj8moreContainer4label']";
    }
}

class pageProduct {
    constructor (page) {
        this.page = page;
        this.linkSorting = "xpath=//span[text()='Sorting']";
        this.americanoProduct = "xpath=//div[@data-slug='americano']";
        this.americanoPriceElement = "xpath=//span[@class='cfpn1d']";
        this.buttonAmrIncrement = "xpath=.//button[@name='increment']";
        this.americanoQuantityField = "xpath=.//input[@aria-label='Quantity']";
        this.buttonAddToCartAmricano = "xpath=//span[text()='Add to Cart']";
        this.buttonAddOne = "xpath=//div[@class='s__6VV_1w']//button[@data-hook='counter-plus-button']";
        this.sideCartQuantityField = "xpath=//input[@aria-label='Choose quantity']";
        this.totalItemsPriceLocator = "xpath=//div[@class='OoDGxd']";
        this.buttonViewCart = "xpath=//div[@class='swz4Kl_']";
    }
}

class pageCart {
    constructor (page) {

        this.cartSubtotalText = "xpath=//dd[@data-wix-sub-totals-value='SubTotals.Value']";
        this.cartTotalText = "xpath=//dd[@data-hook='Total.Value']";
        this.cartQuantityText = "xpath=//input[@aria-label='Choose quantity']";
        this.buttonCartCheckout = "xpath=//span[text()='Checkout']";
    }
}

class pageCustomerDetails {
    constructor (page) {

        this.paymentSubtotalText = "xpath=//dl[@data-hook='TotalsSectionDataHooks.SubtotalRow']//dd[@data-hook='total-row-value']";
        this.paymentTotalText = "xpath=//dd[@data-hook='total-row-value']//span[@data-hook='TotalsSectionDataHooks.TotalRowValue']";
        this.paymentItemTotalText = "xpath=//li[@data-hook='LineItemDataHooks.LineItemWrapper']//span[@data-hook='LineItemDataHooks.Price']";
        this.emailField = "xpath=//input[@aria-label='Email']";
        this.invalidEmailError = "xpath=//div[@data-hook='field-error-email']";
        this.firstNameField = "xpath=//input[@id='form-field-input-f845502f-b248-4c86-c784-9a7e5111c9fb-TPAMultiSection_ltbvfekh-dc417a9b']";
        this.lastNameField = "xpath=//input[@id='form-field-input-d7a77011-2501-4b61-2141-5ba30e8a3b1e-TPAMultiSection_ltbvfekh-dc417a9b']";
        this.phoneNumberField = "xpath=//input[@aria-label='Phone. Phone']";
        this.invalidPhoneError = "xpath=//div[@id='form-field-error-8ec4abfb-80a4-4097-973d-f07a55484fa7-TPAMultiSection_ltbvfekh-']";
        this.countryField = "xpath=//div[@data-hook='form-field-country']"; 
        this.countryEgypt = "xpath=//div[@id=':r2:-content_option-EG']"; 
        this.zipCodeField = "xpath=//input[@aria-label='Zip / Postal code']";
        this.buttonContinueBeforeSaveCD = "xpath=//div[@class='shlGd4v']//button[@type='button']";
        this.buttonContinueAfterSaveCD = "xpath=//div[@class='sWBGZlv'] //button[@type='button']";
        this.buttonPlaceOrder = "xpath=//button[@data-hook='place-order-button']";
    }
}

class pageOrderConfirmation {
    constructor (page) {

        this.msgOrderConfirm = "xpath=//span[@data-hook='HeaderDataHook.title']";
        this.linkContinueBrowsing = "xpath=//a[@class='Rs3riP' and text()='Continue Browsing']";
        this.titleHomePage = "xpath=//a//span[@class='wixui-rich-text__text' and text()='Software Testing 101']";
    }
}


// 4. Export the Class
// we need to export the class so it can be accessed by other files 
// in our project.
export {pagePLP};
export {pageProduct};
export {pageCart};
export {pageCustomerDetails};
export {pageOrderConfirmation};


/*
in order to use the class in our test files, we need to import it. all these 
steps will be handled in the test file 3.3
 1. Import Statement
 2. Create an Instance
 3. Call XPath Locators from the Class
Additional text at the bottom:
Import and Use Class in Your Test Files
*/