// The Export keyword allows us to share the URLs class with other files
// Class keyword is used to define a new class
// URLs is the class name indicates that this class intended to store URL information

export class URLs {
// The word static means this property is linked to the class itself, not to any specific instance. 
// You can access it directly from the class without creating an instance from it "object".  
  static pageLinkHomePage = 'https://www.testing101.net/';
  static pageLinkPlaywrightLocators =
    'https://www.testing101.net/playwrightlocators';
}