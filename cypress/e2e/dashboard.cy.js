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
        cy.contains('h6', 'Employee Information')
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
});
