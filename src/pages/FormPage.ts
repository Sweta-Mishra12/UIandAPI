import { BasePage } from './BasePage';

export class FormPage extends BasePage {

  firstNameInput = '#first-name';
  lastNameInput = '#last-name';
  postalCodeInput = '#postal-code';
  continueButton = '#continue';
  errorMessage = '[data-test="error"]';

  async fillCheckoutForm(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {

    await this.type(this.firstNameInput, firstName);
    await this.type(this.lastNameInput, lastName);
    await this.type(this.postalCodeInput, postalCode);
    await this.click(this.continueButton);
  }
}