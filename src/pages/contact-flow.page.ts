import { Page } from '@playwright/test';

/**
 * Page Object Model for encapsulating login and contact creation flows.
 *
 * This class uses the 'this.ui.*' interaction pattern for all UI actions.
 * Pattern: All UI actions are implemented as public async methods, each corresponding to a single user action.
 * Locators are used exactly as provided in the test step mapping.
 */
export class ContactFlowPage {
  private page: Page;
  private ui = this;

  /**
   * Initializes the ContactFlowPage with the provided Playwright Page instance.
   * @param page Playwright Page object
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Fill the Email field with the user's email address for login.
   * @param email The email address to enter
   */
  async fillLoginEmail(email: string): Promise<void> {
    await this.ui.page.getByRole('textbox', { name: 'Email' }).fill(email);
  }

  /**
   * Fill the Password field with the user's password for login.
   * @param password The password to enter
   */
  async fillLoginPassword(password: string): Promise<void> {
    await this.ui.page.getByRole('textbox', { name: 'Password' }).fill(password);
  }

  /**
   * Click the Login button to submit the login form.
   */
  async clickLoginButton(): Promise<void> {
    await this.ui.page.getByText('Login').click();
  }

  /**
   * Click the Create Contact button to start adding a new contact.
   */
  async clickCreateContactButton(): Promise<void> {
    await this.ui.page.getByRole('button').nth(1).click();
  }

  /**
   * Fill the first name field with the contact's first name.
   * @param firstName The contact's first name
   */
  async fillContactFirstName(firstName: string): Promise<void> {
    await this.ui.page.locator('input[name="first_name"]').fill(firstName);
  }

  /**
   * Fill the last name field with the contact's last name.
   * @param lastName The contact's last name
   */
  async fillContactLastName(lastName: string): Promise<void> {
    await this.ui.page.locator('input[name="last_name"]').fill(lastName);
  }

  /**
   * Fill the phone number field with the contact's phone number.
   * @param phoneNumber The contact's phone number
   */
  async fillContactPhoneNumber(phoneNumber: string): Promise<void> {
    await this.ui.page.getByRole('textbox', { name: 'Number' }).fill(phoneNumber);
  }

  /**
   * Click the Company combobox to select or enter a company.
   */
  async clickContactCompanyCombobox(): Promise<void> {
    await this.ui.page.getByRole('combobox').first().click();
  }

  /**
   * Fill the Company field with the contact's company name.
   * @param company The company name
   */
  async fillContactCompany(company: string): Promise<void> {
    await this.ui.page.getByRole('textbox').nth(4).fill(company);
  }

  /**
   * Fill the Email address field with the contact's email.
   * @param email The contact's email address
   */
  async fillContactEmail(email: string): Promise<void> {
    await this.ui.page.getByRole('textbox', { name: 'Email address' }).fill(email);
  }

  /**
   * Click the Save button to save the new contact.
   */
  async clickSaveContactButton(): Promise<void> {
    await this.ui.page.getByRole('button', { name: 'Save' }).click();
  }
}
