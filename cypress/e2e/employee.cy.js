import EmployeePage from '../pages/EmployeePage';
describe('OrangeHRM - Employee Module Test Suite', () => {
    const employeePage = new EmployeePage();
    beforeEach(() => {
        cy.fixture('loginData').then((data) => {
            cy.login(
                data.validUser.username,
                data.validUser.password
            );
        });
    });
    
    it('TC01 - Verify employee creation with random data', () => {
        const randomEmployee = {
            firstName: `QA_${Date.now()}`,
            middleName: 'Automation',
            lastName: 'Tester'
        };
        employeePage.createEmployee(randomEmployee);
    });
    it('TC02 - Verify employee creation with valid first, middle and last name', () => {
        const employee = {
            firstName: `Test_${Date.now()}`,
            middleName: 'Manual',
            lastName: 'Tester'
        };
        employeePage.createEmployee(employee);
    });
    it('TC03 - Verify employee creation with empty first name', () => {
        employeePage.openPIM();
        employeePage.clickAddEmployee();
        employeePage.enterEmployeeDetails({
            firstName: '',
            middleName: 'QA',
            lastName: 'Tester'
        });
        cy.contains('button', 'Save').click();
        employeePage.verifyFirstNameRequired();
    });
    it('TC04 - Verify employee creation with empty last name', () => {
        employeePage.openPIM();
        employeePage.clickAddEmployee();
        employeePage.enterEmployeeDetails({
            firstName: 'Automation',
            middleName: 'QA',
            lastName: ''
        });
        cy.contains('button', 'Save').click();
        employeePage.verifyLastNameRequired();
    });
    it('TC05 - Verify employee creation with all fields empty', () => {
        employeePage.openPIM();
        employeePage.clickAddEmployee();
        employeePage.enterEmployeeDetails({
            firstName: '',
            middleName: '',
            lastName: ''
        });

        cy.contains('button', 'Save').click();

        employeePage.verifyFirstNameRequired();
        employeePage.verifyLastNameRequired();
    });

    it('TC06 - Verify employee name with special characters', () => {
        const employee = {
            firstName: `QA@_${Date.now()}`,
            middleName: 'Test#',
            lastName: 'User'
        };

        employeePage.openPIM();
        employeePage.clickAddEmployee();
        employeePage.enterEmployeeDetails(employee);

        cy.get(employeePage.firstName)
            .should('have.value', employee.firstName);

        cy.get(employeePage.middleName)
            .should('have.value', employee.middleName);

        cy.get(employeePage.lastName)
            .should('have.value', employee.lastName);
    });

    it('TC07 - Verify employee name with numeric characters', () => {
        const employee = {
            firstName: 'QA123',
            middleName: 'Test456',
            lastName: 'User789'
        };

        employeePage.openPIM();
        employeePage.clickAddEmployee();
        employeePage.enterEmployeeDetails(employee);

        cy.get(employeePage.firstName)
            .should('have.value', employee.firstName);
    });

    it('TC08 - Verify employee form with long name', () => {
        const employee = {
            firstName: 'A'.repeat(100),
            middleName: 'B'.repeat(100),
            lastName: 'C'.repeat(100)
        };

        employeePage.openPIM();
        employeePage.clickAddEmployee();
        employeePage.enterEmployeeDetails(employee);

        cy.get(employeePage.firstName)
            .should('be.visible');

        cy.get(employeePage.firstName)
            .invoke('val')
            .should('have.length.at.most', 100);
    });

    it('TC09 - Verify PIM module navigation', () => {
        employeePage.openPIM();

        cy.url()
            .should('include', '/pim/viewEmployeeList');
    });

    it('TC10 - Verify Add Employee page elements', () => {
        employeePage.openPIM();
        employeePage.clickAddEmployee();
        employeePage.verifyAddEmployeePage();
    });

    it('TC11 - Verify search employee by name', () => {
        const employee = {
            firstName: `Search_${Date.now()}`,
            middleName: 'QA',
            lastName: 'Tester'
        };

        employeePage.createEmployee(employee);
        employeePage.openEmployeeList();
        employeePage.searchEmployeeByName(employee.firstName);
        employeePage.verifyEmployeeInList(employee.firstName);
    });
it('TC13 - Verify search with invalid employee name', () => {
    employeePage.openPIM();

    employeePage.searchEmployeeWithoutSuggestion(
        'NonExistingEmployee987654'
    );
});

    it('TC13 - Verify employee list after clicking Reset', () => {
        employeePage.openEmployeeList();
        employeePage.clearSearch();

        cy.contains('button', 'Search')
            .should('be.visible');

        cy.contains('label', 'Employee Name')
            .parent()
            .parent()
            .find('input')
            .should('have.value', '');
    });

    it('TC14 - Verify employee first name update', () => {
        const employee = {
            firstName: `Edit_${Date.now()}`,
            middleName: 'QA',
            lastName: 'Tester'
        };

        employeePage.createEmployee(employee);
        employeePage.openEmployeeList();
        employeePage.searchEmployeeByName(employee.firstName);
        employeePage.editEmployeeFromList(employee.firstName);

        const updatedName = `Updated_${Date.now()}`;

        employeePage.updateFirstName(updatedName);

        cy.get(employeePage.firstName)
            .should('have.value', updatedName);
    });

    it('TC15 - Verify employee deletion', () => {
    const employee = {
        firstName: `Delete_${Date.now()}`,
        middleName: 'QA',
        lastName: 'Tester'
    };

    employeePage.openPIM();

    employeePage.createEmployee(employee);

    employeePage.openEmployeeList();

    employeePage.searchEmployeeByName(employee.firstName);

    employeePage.deleteEmployeeFromList(employee.firstName);

    employeePage.openEmployeeList();

    employeePage.searchEmployeeWithoutSuggestion(employee.firstName);
});

});
