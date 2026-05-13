import { test, Page, expect } from '@playwright/test';
import { DataGenerator } from '../utils/DataGenerator';
import { BasePage } from '../page-objects/BasePage';
import { LoginPage } from '../page-objects/LoginPage';
import authData from '../test-data/auth.json';
import EmployeepwData from '../test-data/Employeepw.json';
import { AddEmployeePage } from '../page-objects/AddEmployeePage';


let employeeusername:string;
const employeepassword = EmployeepwData.password;


test.describe.serial('Employee E2E', () => {
    test.beforeEach(async ({ page }) => {
        // Steps before each test
    const login = new LoginPage(page);
    await login.goto(); 

    });

    test.afterEach(async ({ page }) => {
        // Steps after each test

        await page.close()
    });

    test('HRM_01 - Create a new employee and verify the employee is created successfully', async ({page}) => {
        // To Do:
        // HRM_01: Create a new employee and verify the employee is created successfully
        const login = new LoginPage(page);
        await login.login(authData.validUser.username,authData.validUser.password);

        const addEmployee = new AddEmployeePage(page);
        await addEmployee.navigatetoAddEmployee();

        const [firstName, middleName, lastName] = DataGenerator.randomName().split(' ');
        employeeusername = `${firstName}${Date.now()}`;

        await addEmployee.fillEmployeeDetails(firstName, middleName, lastName);
        await addEmployee.enablecreateloginToggle();
        await addEmployee.filluserDetails(employeeusername, employeepassword);
        await addEmployee.enableStatus();
        await addEmployee.saveButton();
        await addEmployee.personalDetailsheader();


    });


    test('HRM_02 - Login with the created employee and verify the login is successful', async ({page}) => {
        // To Do:
        // HRM_02: Login with the created employee and verify the login is successful

        const login = new LoginPage(page);
        await login.login(employeeusername,employeepassword);
        await expect (page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')).toBeVisible();
    });
})