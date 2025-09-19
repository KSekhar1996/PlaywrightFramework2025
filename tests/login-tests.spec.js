import { expect, test } from '../fixtures/hooks-fixture'
import loginData from '../data/login-data.json'

test.use({
    storageState: {
        cookies:[],
        origins:[]
    }
})

test.describe('Login negative scenarios', {
    tag: '@InvalidLogin',
    annotation: {
        type: 'Story Link',
        description: 'https:****'
    }
}, () => {
    test('[Login] Verify that the user cannot login with an invalid password', async ({goToUrl, loginPage, commonUtils}) => {
        const userName = commonUtils.decryptData(process.env.USER_NAME);    
        await loginPage.login(userName, loginData.wrong_password);
        await expect(loginPage.errorMessage).toHaveText(loginData.error_message);
    })

    test('[Login] Verify that the user cannot login with an invalid username', async ({goToUrl, loginPage, commonUtils}) => {
        const password = commonUtils.decryptData(process.env.PASSWORD);    
        await loginPage.login(loginData.wrong_username, password);
        await expect(loginPage.errorMessage).toHaveText(loginData.error_message);
    })

    test('[Login] Verify that the user cannot login with invalid credentials', async ({goToUrl, loginPage, commonUtils}) => {   
        await loginPage.login(loginData.wrong_username, loginData.wrong_password);
        await expect(loginPage.errorMessage).toHaveText(loginData.error_message);
    })
})

