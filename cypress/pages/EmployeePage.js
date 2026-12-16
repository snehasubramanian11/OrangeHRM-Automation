
class EmployeePage {
    selectors = {
        pimMenu: '.oxd-main-menu-item',
        employeeInformation: 'h5',
        addEmployeeLink: 'a.oxd-topbar-body-nav-tab-item',
        addEmployeeTitle: 'h6.orangehrm-main-title',
        firstName: 'input[name="firstName"]',
        middleName: 'input[name="middleName"]',
        lastName: 'input[name="lastName"]',
        saveButton: 'button[type="submit"]',
        employeeNameLabel: 'label',
        autocompleteOption: '.oxd-autocomplete-option',
        searchButton: 'button[type="submit"]',
        resetButton: 'button[type="reset"]',
        tableRows: '.oxd-table-body .oxd-table-row',
        toast: '.oxd-toast',
        loader: '.oxd-form-loader'
    };

    openPIM() {
        cy.get(this.selectors.pimMenu)
            .contains('PIM')
            .click();

        cy.url({ timeout: 20000 })
            .should('include', '/pim/viewEmployeeList');

        cy.contains('h5', 'Employee Information')
            .should('be.visible');
    }

    openEmployeeList() {
        cy.visit('/web/index.php/pim/viewEmployeeList');

        cy.url({ timeout: 20000 })
            .should('include', '/pim/viewEmployeeList');

        cy.contains('h5', 'Employee Information')
            .should('be.visible');
    }

    clickAddEmployee() {
        this.openEmployeeList();

        cy.contains('a', 'Add Employee')
            .should('be.visible')
            .click();

        cy.url({ timeout: 20000 })
            .should('include', '/pim/addEmployee');

        cy.contains('h6', 'Add Employee')
            .should('be.visible');

        this.waitForForm();
    }

    waitForForm() {
        cy.get(this.selectors.loader, { timeout: 20000 })
            .should('not.exist');

        cy.get(this.selectors.firstName)
            .should('be.visible')
            .and('be.enabled');
    }

    verifyAddEmployeePage() {
        cy.contains('h6', 'Add Employee')
            .should('be.visible');

        cy.get(this.selectors.firstName)
            .should('be.visible');

        cy.get(this.selectors.middleName)
            .should('be.visible');

        cy.get(this.selectors.lastName)
            .should('be.visible');

        cy.contains('button', 'Save')
            .should('be.visible')
            .and('be.enabled');

        cy.contains('button', 'Cancel')
            .should('be.visible');
    }

    clearEmployeeDetails() {
        this.waitForForm();

        cy.get(this.selectors.firstName).clear();
        cy.get(this.selectors.middleName).clear();
        cy.get(this.selectors.lastName).clear();
    }

    enterEmployeeDetails(firstName, middleName, lastName) {
        this.waitForForm();

        cy.get(this.selectors.firstName).clear();

        if (firstName) {
            cy.get(this.selectors.firstName).type(firstName);
        }

        cy.get(this.selectors.middleName).clear();

        if (middleName) {
            cy.get(this.selectors.middleName).type(middleName);
        }

        cy.get(this.selectors.lastName).clear();

        if (lastName) {
            cy.get(this.selectors.lastName).type(lastName);
        }
    }

    saveEmployee() {
        cy.intercept({
            method: 'POST',
            pathname: '/web/index.php/api/v2/pim/employees'
        }).as('createEmployee');

        cy.contains('button', 'Save')
            .should('be.visible')
            .and('be.enabled')
            .click();

        cy.wait('@createEmployee', { timeout: 30000 })
            .then(({ response }) => {
                expect(response.statusCode).to.be.oneOf([200, 201]);
            });

        this.verifyEmployeeSaved();
    }

    verifyEmployeeSaved() {
        cy.get(this.selectors.toast, { timeout: 20000 })
            .should('be.visible')
            .and('contain.text', 'Successfully Saved');
    }

    verifyRequiredFieldErrors() {
        cy.get('.oxd-input-field-error-message')
            .should('be.visible')
            .and('contain.text', 'Required');
    }

    searchEmployee(employeeName) {
        this.openEmployeeList();

        cy.intercept({
            method: 'GET',
            pathname: '/web/index.php/api/v2/pim/employees',
            query: {
                nameOrId: employeeName,
                includeEmployees: 'onlyCurrent'
            }
        }).as('employeeSearch');

        cy.contains('label', 'Employee Name')
            .closest('.oxd-input-group')
            .find('input')
            .should('be.visible')
            .clear()
            .type(employeeName);

        cy.wait('@employeeSearch', { timeout: 20000 });

        cy.get(this.selectors.autocompleteOption, {
            timeout: 15000
        }).should('be.visible');

        cy.contains(this.selectors.autocompleteOption, employeeName)
            .should('be.visible')
            .click();

        cy.contains('button', 'Search')
            .should('be.enabled')
            .click();

        cy.get(this.selectors.tableRows, { timeout: 20000 })
            .should('be.visible');
    }

    verifyEmployeeInResults(employeeName) {
        cy.get(this.selectors.tableRows)
            .should('contain.text', employeeName);
    }

    searchInvalidEmployee(employeeName) {
        this.openEmployeeList();

        cy.intercept({
            method: 'GET',
            pathname: '/web/index.php/api/v2/pim/employees',
            query: {
                nameOrId: employeeName,
                includeEmployees: 'onlyCurrent'
            }
        }).as('invalidEmployeeSearch');

        cy.contains('label', 'Employee Name')
            .closest('.oxd-input-group')
            .find('input')
            .clear()
            .type(employeeName);

        cy.wait('@invalidEmployeeSearch', { timeout: 20000 });

        cy.get(this.selectors.autocompleteOption, {
            timeout: 15000
        }).should('contain.text', 'No Records Found');

        cy.contains('button', 'Search').click();

        cy.contains('.oxd-table-body', 'No Records Found', {
            timeout: 20000
        }).should('be.visible');
    }

    resetEmployeeSearch() {
        this.openEmployeeList();

        cy.contains('label', 'Employee Name')
            .closest('.oxd-input-group')
            .find('input')
            .type('TestEmployee');

        cy.contains('button', 'Reset')
            .should('be.enabled')
            .click();

        cy.contains('label', 'Employee Name')
            .closest('.oxd-input-group')
            .find('input')
            .should('have.value', '');
    }

    editEmployee(employeeName, updatedFirstName) {
        this.searchEmployee(employeeName);

        cy.get(this.selectors.tableRows)
            .contains(employeeName)
            .closest('.oxd-table-row')
            .within(() => {
                cy.get('i.bi-pencil-fill')
                    .should('be.visible')
                    .click();
            });

        cy.url({ timeout: 20000 })
            .should('include', '/pim/viewPersonalDetails/');

        cy.get(this.selectors.firstName, { timeout: 20000 })
            .should('be.visible')
            .clear()
            .type(updatedFirstName);

        cy.contains('button', 'Save')
            .first()
            .should('be.enabled')
            .click();

        cy.get(this.selectors.toast, { timeout: 20000 })
            .should('be.visible')
            .and('contain.text', 'Successfully Updated');
    }

    deleteEmployee(employeeName) {
        this.searchEmployee(employeeName);

        cy.get(this.selectors.tableRows)
            .contains(employeeName)
            .closest('.oxd-table-row')
            .within(() => {
                cy.get('i.bi-trash')
                    .should('be.visible')
                    .click();
            });

        cy.get('.oxd-dialog-container')
            .should('be.visible');

        cy.contains('button', 'Yes, Delete')
            .should('be.enabled')
            .click();

        cy.get(this.selectors.toast, { timeout: 20000 })
            .should('be.visible')
            .and('contain.text', 'Successfully Deleted');
    }

    generateEmployeeData(prefix = 'QA') {
        const unique = Date.now();

        return {
            firstName: `${prefix}_${unique}`,
            middleName: 'Automation',
            lastName: 'Tester'
        };
    }

    createEmployee(employee) {
        this.clickAddEmployee();

        this.enterEmployeeDetails(
            employee.firstName,
            employee.middleName,
            employee.lastName
        );

        this.saveEmployee();
    }
}

export default EmployeePage;
