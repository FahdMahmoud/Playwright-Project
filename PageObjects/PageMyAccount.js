// create a class to hold all the xpath locator needed to interact 
// with my account page  

class pageMyAccount {
    constructor(page) {
        this.page = page;

        // define the relevant xpath as parameters here
        this.linkMyAddress = "xpath=//span[@class='ZtqOXT' and text()='My Addresses']";

        // locate the iframe of the my address page to allow us interact with the elements inside it
        // Locate the Add New Address popup iframe using a partial match on the name
        // this.IframeMyAddress = "xpath=//iframe[@class='UkML6' and @aria-label='My Addresses']";
        this.IframeMyAddress = "xpath=//*[@id='TPASection_ltbvfhho']/iframe";

        this.buttonAddNewAddress = "xpath=//div[@class='_10o0_ _26mkp hidden-mobile']//button[@data-hook='button' and text()='Add New Address']";
        
        // locate the iframe of the add new address page to allow us interact with the elements inside it
        // When dealing with an iframe containing the elements of the add new address form, basic locators may not work correctlly
        this.iframeAddNewAddress = "xpath=//iframe[contains(@name,'tpapopup')]";                                

        // locate the first name field in the add new address form
        this.inputFirstNmae = "xpath=//input[@id='firstName-field']";

        // locate the first name field in the add new address form
        this.inputLirstNmae = "xpath=//input[@id='lastName-field']";

        this.inputCompanyname = "xpath=//input[@id='company-field']";

        this.inputAddressLine1 = "xpath=//input[@id='addressLine1-field']";

        this.inputAddressLine2 = "xpath=//input[@id='addressLine2-field']";

        this.inputCity = "xpath=//input[@id='city-field']";

        // To select a country first we need to locate the country drop down list 
        this.dropdownCountry = "xpath=//input[@id='country-field']";

        // Second to select the country from the list
        this.dropdownOptionEgypt = "xpath= //*[@data-hook='dropdown-item-EGY']";

        // To select a region first we need to locate the region drop down list 
        this.dropdownRegion = "xpath=//input[@id='subdivision-field']";

        // Second to select the region from the list Cairo
        this.dropdownOptionCairo = "xpath= //*[@data-hook='dropdown-item-C']";

        this.inputZipCode = "xpath=//input[@id='zipCode-field']";

        this.inputPhone = "xpath=//input[@id='phone-field']";

        this.checkBox = "xpath=//label[@data-hook='label' and text()='Make this my default address']";

        // Add 
        this.buttonAddAddress = "xpath=//button[@data-hook='submit-add-address']";

        // Edit Address button
        this.buttonEditAddress = "xpath=//button[@data-hook='button'][contains(.,'Edit')]";

        // Update address button
        this.buttonUpdateAddress = "xpath=//span[text()='Update Address']";

        // Address section after the address saved
        this.sectionAddress = "xpath=//address[@data-hook='formatted-address']";

    }

}

export {pageMyAccount};