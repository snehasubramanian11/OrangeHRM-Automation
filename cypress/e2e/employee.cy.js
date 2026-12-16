import EmployeePage from '../pages/EmployeePage';
describe('OrangeHRM - Employee Module Test Suite', () => {

    const employeePage = new EmployeePage();
    let employeeData;

    before(() => {
        cy.fixture('employeeData').then((data) => {
            employeeData = data;
        });
    });

    beforeEach(() => {
        cy.visit('/web/index.php/auth/login');

        cy.get('input[name="username"]')
            .should('be.visible')
            .type('Admin');

        cy.get('input[name="password"]')
            .should('be.visible')
            .type('admin123');

        cy.get('button[type="submit"]')
            .should('be.enabled')
            .click();

        cy.url({ timeout: 20000 })
            .should('include', '/dashboard/index');

        cy.get('.oxd-main-menu')
            .filter(':visible')
            .should('have.length.at.least', 1);
    });

    it('TC01 - Verify employee creation with random data', () => {
        const employee = employeePage.generateEmployeeData('QA');

        employeePage.createEmployee(employee);
        employeePage.verifyEmployeeSaved();
    });

    it('TC02 - Verify employee creation with valid fixture data', () => {
        employeePage.createEmployee(employeeData[0]);
        employeePage.verifyEmployeeSaved();
    });

    it('TC03 - Verify employee creation with empty first name', () => {
        employeePage.clickAddEmployee();

        const employee = employeeData[0];

        employeePage.enterEmployeeDetails(
            '',
            'Automation',
            employee.lastName
        );

        employeePage.saveEmployee();

        cy.get('input[name="firstName"]')
            .closest('.oxd-input-group')
            .find('.oxd-input-field-error-message')
            .should('be.visible')
            .and('contain.text', 'Required');
    });

    it('TC04 - Verify employee creation with empty last name', () => {
        employeePage.clickAddEmployee();

        const employee = employeeData[1];

        employeePage.enterEmployeeDetails(
            employee.firstName,
            employee.middleName,
            ''
        );

        employeePage.saveEmployee();

        cy.get('input[name="lastName"]')
            .closest('.oxd-input-group')
            .find('.oxd-input-field-error-message')
            .should('be.visible')
            .and('contain.text', 'Required');
    });

    it('TC05 - Verify employee creation with all fields empty', () => {
        employeePage.clickAddEmployee();

        employeePage.clearEmployeeDetails();

        cy.contains('button', 'Save').click();

        cy.get('.oxd-input-field-error-message')
            .should('have.length.at.least', 2);

        cy.get('.oxd-input-field-error-message')
            .each(($error) => {
                cy.wrap($error)
                    .should('contain.text', 'Required');
            });
    });

    it('TC06 - Verify employee creation using fixture record 2', () => {
        employeePage.createEmployee(employeeData[1]);
        employeePage.verifyEmployeeSaved();
    });

    it('TC07 - Verify employee creation using fixture record 3', () => {
        employeePage.createEmployee(employeeData[2]);
        employeePage.verifyEmployeeSaved();
    });

    it('TC08 - Verify employee creation using fixture record 4', () => {
        employeePage.createEmployee(employeeData[3]);
        employeePage.verifyEmployeeSaved();
    });
    it('TC09 - Verify employee creation using fixture record 5', () => {
        employeePage.createEmployee(employeeData[4]);
        employeePage.verifyEmployeeSaved();
    });
});
