class pageHome {
    constructor (page) {
        this.linkLoginHomePage = "xpath=//span[text()='Log In']";
        this.linkLoginSignUpPage ="xpath=//button[@data-testid='signUp.switchToSignUp']";
        this.inputEmailField = "xpath=//div[@class='nuFEsg']//input[@type='email']";
        this.inputPasswordField = "xpath=//div[@class='nuFEsg']//input[@type='password']";
        this.buttonLogin = "xpath=//button[@aria-label='Log In']//span[@class='OR4Nv8 wixui-button__label' and text()='Log In']";
        
        // A button that contain the User name after the login is success
        this.myAccountButton = "xpath=//*[@data-testid='handle-button']";

        this.msgBlankEmail = "xpath=//span[text()='Email cannot be blank']";
        this.msgBlankPassword = "xpath=//span[text()='Make sure you enter a password.']";
        this.msgInvalidEmail ="xpath=//span[text()='Double check your email and try again.']";
        this.msgInvalidPassword = "xpath=//span[text()='Wrong email or password']";
        this.msgNonExistEmail = "xpath=//span[@data-testid='siteMembers.inlineErrorMsg']";
    }      
}

export{pageHome};