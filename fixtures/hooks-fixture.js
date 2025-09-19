import { test as base, expect } from './common-fixture.js';

/**
 * Extend common-fixture to add goToUrl and logout hooks.
 * Do NOT overwrite inherited types — IntelliSense will still detect dashboardPage, pimPage, etc.
 */
export const test = base.extend({
  goToUrl: async ({ loginPage }, use) => {
    await loginPage.goToOrangeHrm();
    await use();
  },
  logout: async ({ dashboardPage }, use) => {
    await use();
    await dashboardPage.logout();
  }
});

export { expect };
