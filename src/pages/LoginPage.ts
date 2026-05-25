import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  usernameInput = 'input[name="username"]';
  passwordInput = 'input[name="password"]';
  loginButton = 'button.oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button';
  errorMessage = 'p.oxd-text.oxd-text--p.oxd-alert-content-text';

  async login(username: string, password: string) {

    await this.type(this.usernameInput, username);

    await this.type(this.passwordInput, password);

    await this.click(this.loginButton);
  }
}