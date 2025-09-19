export class LoginPage {
  constructor(page) {
    this.page = page;
    this.userName = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByText('Invalid credentials');
  }

  async goToOrangeHrm() {
    await this.page.goto(
      `${process.env.BASE_URL}/web/index.php/auth/login`
    );
  }

  async login(userName, password) {
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.loginButton.click();
  }


}
