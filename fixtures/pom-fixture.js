import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { PimPage } from '../pages/PimPage.js';

/**
 * @typedef {import('../pages/LoginPage.js').LoginPage} LoginPageType
 * @typedef {import('../pages/DashboardPage.js').DashboardPage} DashboardPageType
 * @typedef {import('../pages/PimPage.js').PimPage} PimPageType
 */

/**
 * @type {import('@playwright/test').TestType<{
 *   loginPage: LoginPageType,
 *   dashboardPage: DashboardPageType,
 *   pimPage: PimPageType
 * }, {}>}
 */
export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  pimPage: async ({ page }, use) => {
    await use(new PimPage(page));
  }
});

export { expect };
