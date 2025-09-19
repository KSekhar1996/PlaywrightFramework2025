import { test, expect } from '../fixtures/hooks-fixture'

test.use({
    storageState: {
        cookies:[],
        origins:[]
    }
})

test.describe('Login positive scenario', {
    tag: '@visual',
    annotation: {
        type: 'Story Link',
        description: 'https:*******'
    }
}, () => {

    test('Login with valid data', {
        tag: '@visual',
        annotation: {
            type: 'Test case link',
            description: 'htpps:*****'
        }
    }, async ({goToUrl, commonUtils, loginPage, dashboardPage}) => {
        const userName = commonUtils.decryptData(process.env.USER_NAME);
        const password = commonUtils.decryptData(process.env.PASSWORD);
        await loginPage.login(userName, password);

        await expect(dashboardPage.leftSideMenu).toHaveScreenshot('LeftSideMenu.png');
    })
})