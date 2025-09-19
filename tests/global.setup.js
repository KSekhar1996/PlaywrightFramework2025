import { test } from '../fixtures/common-fixture.js';
import { expect } from '../fixtures/common-fixture.js';

test('Global setup for auto login', async ({ page, loginPage, dashboardPage, commonUtils }) => {
  const decryptedUserName = commonUtils.decryptData(process.env.USER_NAME);
  const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD);

  await loginPage.goToOrangeHrm();
  await loginPage.login(decryptedUserName, decryptedPassword);

  await page.waitForURL(process.env.BASE_URL + "/web/index.php/dashboard/index");

  await expect(dashboardPage.dashBoardTitle).toHaveText("Dashboard");

  await page.context().storageState({
    path: './playwright/.auth/auth.json'
  })
});
