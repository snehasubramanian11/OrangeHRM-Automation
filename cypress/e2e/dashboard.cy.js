import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();
describe('OrangeHRM - Dashboard Testing', () => {
    beforeEach(() => {
        cy.visit('/web/index.php/auth/login');
        loginPage.login('Admin', 'admin123');
        dashboardPage.verifyDashboard();
    });
    it('TC01 - Verify successful redirection to dashboard', () => {
        dashboardPage.verifyDashboard();
    });
    it('TC02 - Verify dashboard URL', () => {
        dashboardPage.verifyDashboardURL();
    });
    it('TC03 - Verify dashboard heading is displayed', () => {
        cy.contains('h6', /^Dashboard$/)
            .should('be.visible');
    });
    it('TC04 - Verify all dashboard widgets are displayed', () => {
        dashboardPage.verifyDashboardWidgets();
    });
    it('TC05 - Verify dashboard navigation modules', () => {
        dashboardPage.verifyNavigationModules();
    });
it('TC06 - Verify navigation to PIM module', () => {
    dashboardPage.clickPIM();
    cy.url().should('include', '/pim/viewEmployeeList');
    cy.get('.oxd-topbar-header-breadcrumb-module')
        .should('be.visible')
        .and('have.text', 'PIM');
    cy.contains('h5', 'Employee Information')
        .should('be.visible');
});
it('TC07 - Verify navigation to Admin module', () => {
        dashboardPage.clickAdmin();
        cy.url().should('include', '/admin/');
    });
it('TC08 - Verify dashboard loading time', () => {
        const startTime = Date.now();
        cy.visit('/web/index.php/dashboard/index');
        cy.contains('h6', /^Dashboard$/, {
            timeout: 20000
        }).should('be.visible').then(() => {
            const loadTime = Date.now() - startTime;
            cy.log(`Dashboard load time: ${loadTime} ms`);
            expect(loadTime).to.be.lessThan(10000);
        });
    });

    it('TC09 - Verify dashboard menu search functionality', () => {
        cy.get('input[placeholder="Search"]')
            .should('be.visible')
            .clear()
            .type('PIM');

        cy.contains('.oxd-main-menu-item', 'PIM')
            .should('be.visible');
    });

    it('TC11 - Verify Quick Launch buttons', () => {
        const quickLaunchOptions = [
            'Assign Leave',
            'Leave List',
            'Timesheets',
            'Apply Leave',
            'My Leave',
            'My Timesheet'
        ];

        quickLaunchOptions.forEach((option) => {
            cy.contains(option)
                .should('be.visible');
        });
    });

    it('TC12 - Verify employee distribution by sub unit chart', () => {
        cy.contains('Employee Distribution by Sub Unit')
            .should('be.visible');

        cy.contains('Employee Distribution by Sub Unit')
            .parents('.orangehrm-dashboard-widget')
            .should('be.visible')
            .within(() => {
                cy.get('svg, canvas')
                    .should('exist');
            });
    });

    it('TC13 - Verify employee distribution by location chart', () => {
        cy.contains('Employee Distribution by Location')
            .should('be.visible');

        cy.contains('Employee Distribution by Location')
            .parents('.orangehrm-dashboard-widget')
            .should('be.visible')
            .within(() => {
                cy.get('svg, canvas')
                    .should('exist');
            });
    });

    it('TC14 - Verify dashboard access after session expiration', () => {
        cy.clearCookies();

        cy.visit('/web/index.php/dashboard/index');

        cy.url().should('include', '/auth/login');

        cy.get('input[name="username"]')
            .should('be.visible');

        cy.get('input[name="password"]')
            .should('be.visible');
    });

    it('TC15 - Verify dashboard access after attendance punch in/out', () => {
        cy.visit('/web/index.php/attendance/punchIn');

        cy.url().should('include', '/attendance/');

        cy.contains('h6', /Punch In|Punch Out/i)
            .should('be.visible');
    });

    it('TC16 - Verify My Actions links', () => {
        cy.contains('Pending Self Review')
            .should('be.visible');

        cy.contains('Candidates to Interview')
            .should('be.visible');
    });

    it('TC17 - Verify Upgrade button functionality', () => {
        cy.contains('Upgrade')
            .should('be.visible')
            .and('have.length.at.least', 1);
    });

    it('TC18 - Verify profile dropdown functionality', () => {
        cy.get('.oxd-userdropdown-tab')
            .should('be.visible')
            .click();

        const profileOptions = [
            'About',
            'Support',
            'Change Password',
            'Logout'
        ];

        profileOptions.forEach((option) => {
            cy.contains('.oxd-userdropdown-link', option)
                .should('be.visible');
        });
    });

});
