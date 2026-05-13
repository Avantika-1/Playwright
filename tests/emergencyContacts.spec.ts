import { test, Page } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { MyInfoPage } from '../page-objects/MyInfoPage';
import { EmergencyContactsPage } from '../page-objects/EmergencyContactsPage';
import { TestDataHelper } from '../utils/TestDataHelper';
import { DataGenerator } from '../utils/DataGenerator';

const auth = TestDataHelper.loadJson('auth.json');
const ecData = TestDataHelper.loadJson('emergencyContacts.json');

test.describe('Emergency Contacts', () => {
  let loginPage: LoginPage;
  let myInfoPage: MyInfoPage;
  let emergencyContactsPage: EmergencyContactsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    myInfoPage = new MyInfoPage(page);
    emergencyContactsPage = new EmergencyContactsPage(page);
    await loginPage.goto();
    await loginPage.login(auth.validUser.username, auth.validUser.password);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  test('should add an emergency contact successfully', async () => {
    const contact = {
      name: DataGenerator.randomName(),
      relationship: DataGenerator.randomItem(ecData.relationships),
      homeTelephone: DataGenerator.randomPhone(),
      mobile: DataGenerator.randomPhone(),
    };

    await myInfoPage.open();
    await myInfoPage.goToEmergencyContacts();

    await emergencyContactsPage.clickAdd();
    await emergencyContactsPage.fillContactForm(
      contact.name,
      contact.relationship,
      contact.homeTelephone,
      contact.mobile
    );
    await emergencyContactsPage.save();

    await emergencyContactsPage.verifyContactExists(contact.name);
  });
});
