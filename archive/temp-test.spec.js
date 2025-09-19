import { test, expect } from '../fixtures/hooks-fixture.js';

// test.beforeEach('Before each hook', async({ loginPage }) => {
//   await loginPage.goToOrangeHrm();
// })

// test.afterEach('After each hook', async({ dashboardPage }) => {
//   await dashboardPage.logout();
// })

test('Login test', async ({ page, goToUrl, logout }) => {
  // Decrypt credentials using fixture
  // const decryptedUserName = commonUtils.decryptData(process.env.USER_NAME);
  // const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD);

  //await loginPage.login(decryptedUserName, decryptedPassword);
  console.log(await page.title())
});

