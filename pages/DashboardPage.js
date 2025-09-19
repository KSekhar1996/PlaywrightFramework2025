export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.dashBoardTitle = page.locator('.oxd-topbar-header-breadcrumb h6');
    this.leftSideMenu = page.locator('.oxd-sidepanel-body');
  }

  async navigateToPim() {
    await this.pimMenu.click();
  }

  async logout() {
    await this.logoutButton.click();
  }
}
