import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {

  dashboardTitle = 'h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module';
  menuButton = 'a.oxd-main-menu-item.active';
  logoutLink = '#logout_sidebar_link';

  async clickMenu() {

    await this.click(this.menuButton);
  }

  async logout() {
    await this.click(this.logoutLink);
  }
}