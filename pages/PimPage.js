export class PimPage {
    constructor(page) {
        this.page = page;
        this.addButton = page.getByRole('button', { name: ' Add '});
        this.firstNameField = page.getByPlaceholder('First Name');
        this.middleNameField = page.getByPlaceholder('Middle Name');
        this.lastNameField = page.getByPlaceholder('Last Name');
        this.saveButton = page.getByRole('button', { name: ' Save '});
        this.successToast = page.locator("p[class*='oxd-text--toast-title']");

        this.employeeNameText = page.locator('[class="orangehrm-edit-employee-name"] h6');
    }

    async addEmployee(firstName, middleName, lastName) {
        await this.addButton.click();
        await this.firstNameField.fill(firstName);
        await this.middleNameField.fill(middleName);
        await this.lastNameField.fill(lastName);
        await this.saveButton.click();
    }

    async waitForEmployeeTitle() {
        await this.employeeNameText.waitFor({state : 'visible'});
    }
}