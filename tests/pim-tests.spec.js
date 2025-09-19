import {test, expect} from '../fixtures/hooks-fixture'
import pimData from '../data/pim-module-data.json'

test('[PIM]Verify that a new employee is successfully created under the PIM module', {tag: ['@ui', '@smoke'],
    annotation: {
        type: 'Test Case Link',
        description: "https:****"
    }
}, async({page, goToUrl, dashboardPage, pimPage}) => {
    await test.step('Open PIM Module', async() => {
        await dashboardPage.navigateToPim();
    })
    
    await test.step('Add Employee and Validate the name', async() => {
        await pimPage.addEmployee(pimData.first_name, pimData.middle_name, pimData.last_name);
        await expect(pimPage.successToast).toHaveText('Success');
        await expect(pimPage.employeeNameText).toHaveText(`${pimData.first_name} ${pimData.last_name}`);
    })
    
})