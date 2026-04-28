import { test, expect } from '@playwright/test';
import { ContactFlowPage } from '../src/pages/contact-flow.page';

/**
 * @testcase Login and create a new contact
 *
 * Steps:
 * 1. Fill the Email field with the user's email address for login.
 * 2. Fill the Password field with the user's password for login.
 * 3. Click the Login button to submit the login form.
 * 4. Click the Create Contact button to start adding a new contact.
 * 5. Fill the first name field with the contact's first name.
 * 6. Fill the last name field with the contact's last name.
 * 7. Fill the phone number field with the contact's phone number.
 * 8. Click the Company combobox to select or enter a company.
 * 9. Fill the Company field with the contact's company name.
 * 10. Fill the Email address field with the contact's email.
 * 11. Click the Save button to save the new contact.
 *
 * Credentials and sensitive data are sourced from environment variables or config.
 */
test('Login and create a new contact', async ({ page }) => {
  // Use minimal prints for debug logging if no logger is available
  const logger = console;
  const contactFlow = new ContactFlowPage(page);

  // Credentials from environment variables
  const userEmail = process.env.TEST_USER_EMAIL || '';
  const userPassword = process.env.TEST_USER_PASSWORD || '';

  // Contact data (could be parameterized/configured)
  const contactFirstName = 'John';
  const contactLastName = 'Doe';
  const contactPhone = '1234567890';
  const contactCompany = 'TestCompany';
  const contactEmail = 'validemail.com';

  logger.log('Filling login email...');
  await contactFlow.fillLoginEmail(userEmail);

  logger.log('Filling login password...');
  await contactFlow.fillLoginPassword(userPassword);

  logger.log('Clicking login button...');
  await contactFlow.clickLoginButton();

  logger.log('Clicking create contact button...');
  await contactFlow.clickCreateContactButton();

  logger.log('Filling contact first name...');
  await contactFlow.fillContactFirstName(contactFirstName);

  logger.log('Filling contact last name...');
  await contactFlow.fillContactLastName(contactLastName);

  logger.log('Filling contact phone number...');
  await contactFlow.fillContactPhoneNumber(contactPhone);

  logger.log('Clicking company combobox...');
  await contactFlow.clickContactCompanyCombobox();

  logger.log('Filling contact company...');
  await contactFlow.fillContactCompany(contactCompany);

  logger.log('Filling contact email...');
  await contactFlow.fillContactEmail(contactEmail);

  logger.log('Clicking save contact button...');
  await contactFlow.clickSaveContactButton();

  // Optionally, add assertions here to verify contact creation
});

test.describe('Login and Create Contact with Valid Data', () => {
  test('should login and create a contact with all valid fields', async ({ page }) => {
    const ui = new ContactFlowPage(page);
    const validContactData = {
      userName: 'ramakrishnatest@yopmail.com',
      password: 'Ramakrishna#456',
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '1234567890',
      company: 'ABC Corp',
      email: 'validemail.com',
      category: 'Lead',
      status: 'Active',
      description: 'Test contact',
      street: '123 Main St',
      city: 'Metropolis',
      state: 'NY',
      postCode: '10001',
      number: '42',
      home: '555-0001',
      work: '555-0002',
      mobile: '555-0003'
    };
    await ui.login(validContactData.userName, validContactData.password);
    await ui.createContact(validContactData);
    // Optionally, add assertions here to verify contact creation
  });
});

describe('Contact Creation - Valid Data (Login + Create Contact + All Valid Fields)', () => {
  it('should create a contact with all valid fields after login', async ({ page }) => {
    const contactFlow = new ContactFlowPage(page);
    const validContactData = {
      userName: 'ramakrishnatest@yopmail.com',
      password: 'Ramakrishna#456',
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '1234567890',
      company: 'ABC Corp',
      email: 'validemail.com',
      category: 'Lead',
      status: 'Active'
    };
    await contactFlow.createContact(validContactData);
    // Optionally, add assertions here to verify contact creation
  });
});

