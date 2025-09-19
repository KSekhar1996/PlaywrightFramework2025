import { test as base, expect } from './pom-fixture.js';
import CommonUtils from '../utils/CommonUtils.js';

/**
 * @typedef {import('../utils/CommonUtils.js').default} CommonUtilsType
 */

/**
 * Extend the base fixture and add `commonUtils`.
 * Types from pom-fixture are preserved.
 */
export const test = base.extend({
  commonUtils: async ({}, use) => {
    await use(new CommonUtils());
  }
});

export { expect };
