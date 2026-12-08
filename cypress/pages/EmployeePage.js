class EmployeePage {

    firstName = '[name="firstName"]';
    middleName = '[name="middleName"]';
    lastName = '[name="lastName"]';
    saveButton = 'button[type="submit"]';
openPIM() {
    cy.get('a.oxd-main-menu-item')
        .contains('PIM')
        .should('be.visible')
        .click();

    cy.url({ timeout: 20000 })
        .should('include', '/pim/viewEmployeeList');

    cy.contains('h5', 'Employee Information', {
        timeout: 20000
    }).should('be.visible');
}

   
clickAddEmployee() {
    cy.contains('a', 'Add Employee', {
        timeout: 15000
    })
        .should('be.visible')
        .click();

    cy.url({ timeout: 15000 })
        .should('include', '/pim/addEmployee');

    cy.contains('h6', 'Add Employee')
        .should('be.visible');
}
    verifyAddEmployeePage() {
        cy.contains('h6', 'Add Employee')
            .should('be.visible');

        cy.get(this.firstName).should('be.visible');
        cy.get(this.middleName).should('be.visible');
        cy.get(this.lastName).should('be.visible');

        cy.contains('button', 'Save')
            .should('be.visible');
    }

    enterEmployeeDetails(employee) {
        cy.get(this.firstName).clear();

        if (employee.firstName) {
            cy.get(this.firstName).type(employee.firstName);
        }

        cy.get(this.middleName).clear();

        if (employee.middleName) {
            cy.get(this.middleName).type(employee.middleName);
        }

        cy.get(this.lastName).clear();

        if (employee.lastName) {
            cy.get(this.lastName).type(employee.lastName);
        }
    }

   saveEmployee() {
    cy.intercept('POST', '**/api/v2/pim/employees').as('createEmployee');

    cy.contains('button', 'Save')
        .should('be.visible')
        .and('be.enabled')
        .click();

    cy.wait('@createEmployee', { timeout: 15000 }).then((interception) => {
        expect(interception.response.statusCode).to.be.oneOf([200, 201]);
    });

    cy.get('.oxd-toast', { timeout: 15000 })
        .should('be.visible')
        .and('contain.text', 'Successfully Saved');
}

    verifyEmployeeSaved() {
    cy.get('body').then(($body) => {
        if ($body.find('.oxd-toast').length > 0) {
            cy.get('.oxd-toast')
                .should('be.visible')
                .and('contain.text', 'Successfully Saved');
        } else {
            cy.get('.oxd-form')
                .should('be.visible')
                .then(($form) => {
                    cy.log('Employee was not saved. Checking form validation errors.');

                    cy.wrap($form)
                        .find('.oxd-input-field-error-message')
                        .then(($errors) => {
                            if ($errors.length > 0) {
                                cy.log('Form validation errors: ' + $errors.text());
                            }
                        });
                });

            throw new Error('Employee save confirmation was not displayed. Check form validation errors.');
        }
    });
}

    verifyFirstNameRequired() {
        cy.get(this.firstName)
            .closest('.oxd-input-group')
            .contains('Required')
            .should('be.visible');
    }

    verifyLastNameRequired() {
        cy.get(this.lastName)
            .closest('.oxd-input-group')
            .contains('Required')
            .should('be.visible');
    }

    verifyRequiredValidation() {
        this.verifyFirstNameRequired();
        this.verifyLastNameRequired();
    }

    createEmployee(employee) {
        this.openPIM();
        this.clickAddEmployee();
        this.enterEmployeeDetails(employee);
        this.saveEmployee();
        this.verifyEmployeeSaved();
    }

    openEmployeeList() {
        this.openPIM();

        cy.contains('h5', 'Employee Information')
            .should('be.visible');
    }

    searchEmployeeByName(employeeName) {
        cy.contains('label', 'Employee Name')
            .parent()
            .parent()
            .find('input')
            .clear()
            .type(employeeName);

        cy.get('.oxd-autocomplete-option')
            .contains(employeeName)
            .should('be.visible')
            .click();

        cy.contains('button', 'Search')
            .click();
    }

    searchEmployeeById(employeeId) {
        cy.contains('label', 'Employee Id')
            .parent()
            .parent()
            .find('input')
            .clear()
            .type(employeeId);
        cy.contains('button', 'Search')
            .click();
    }
    verifyEmployeeInList(employeeName) {
        cy.contains('.oxd-table-card', employeeName)
            .should('be.visible');
    }
    searchEmployeeWithoutSuggestion(employeeName) {
    cy.contains('label', 'Employee Name')
        .closest('.oxd-input-group')
        .find('input')
        .should('have.length', 1)
        .should('be.visible')
        .and('be.enabled')
        .clear()
        .type(employeeName);

    cy.get('.oxd-autocomplete-option')
        .should('not.exist');

    cy.contains('button', 'Search')
        .should('be.enabled')
        .click();

    cy.contains('.oxd-table-body', 'No Records Found', {
        timeout: 20000
    }).should('be.visible');
}
    verifyNoEmployeeFound() {
        cy.contains('No Records Found')
            .should('be.visible');
    }
    clearSearch() {
        cy.contains('button', 'Reset')
            .should('be.visible')
            .click();
    }
    editEmployeeFromList(employeeName) {
        cy.contains('.oxd-table-card', employeeName)
            .find('button')
            .first()
            .click();
        cy.contains('h6', 'Personal Details')
            .should('be.visible');
    }
    updateFirstName(newFirstName) {
        cy.get(this.firstName)
            .clear()
            .type(newFirstName);
        cy.contains('button', 'Save')
            .click();
        cy.get('.oxd-toast')
            .should('be.visible')
            .and('contain', 'Successfully Updated');
    }
   deleteEmployeeFromList(employeeName) {
    cy.contains('.oxd-table-card', employeeName)
        .should('be.visible')
        .within(() => {
            cy.get('button')
                .last()
                .click();
        });

    cy.contains('button', 'Yes, Delete')
        .should('be.visible')
        .click();

    cy.get('.oxd-toast')
        .should('be.visible')
        .and('contain', 'Successfully Deleted');
}
}
export default EmployeePage;
