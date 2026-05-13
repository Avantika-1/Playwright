import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddEmployeePage extends BasePage {
  private selectors={
    pimMenu:'//span[text()="PIM"]',
    addemployeeTab:'//a[text()="Add Employee"]',
    firstName:"input[placeholder='First Name']",
    middleName:"input[placeholder='Middle Name']",
    lastName:"input[placeholder='Last Name']",
    employeeID:"div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']",
    createLogindetailsToggle:".oxd-switch-input",
    userName:"//label[contains(text(),'Username')]/../..//input",
    enableStatus:"//label[normalize-space()='Enabled']",
    password:"div[class='oxd-grid-item oxd-grid-item--gutters user-password-cell'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[type='password']",
    confirmPassword:'//label[normalize-space()="Confirm Password"]/../..//input',
    saveButton:"button[type='submit']",
    personalDetailsHeader:"//h6[normalize-space()='Personal Details']",
  }

  constructor(page: Page) {
    super(page);
  }

  // TODO: Add selectors and methods
   async navigatetoAddEmployee(){

    await this.click(this.selectors.pimMenu);
    await this.click(this.selectors.addemployeeTab);

   }

   async fillEmployeeDetails(firstName:string,middleName:string,lastName:string, ){
    await this.fill(this.selectors.firstName,firstName);
    await this.fill(this.selectors.middleName,middleName);
    await this.fill(this.selectors.lastName,lastName);

   }

   async enablecreateloginToggle(){
    await this.click(this.selectors.createLogindetailsToggle);

   }

   async filluserDetails(username:string, password:string){
    await this.fill(this.selectors.userName, username);
    await this.fill(this.selectors.password, password);
    await this.fill(this.selectors.confirmPassword, password);
   }

   async enableStatus() {

    await this.click(this.selectors.enableStatus);
   }
    
   async saveButton(){

    await this.click(this.selectors.saveButton);

   }

   async personalDetailsheader() {
   
    await this.waitForSelector(this.selectors.personalDetailsHeader),({ timeout: 30000 });
   // return await this.page.locator(this.selectors.personalDetailsHeader).isVisible()
   }

} 
