
class DashboardPage {

    dashboardHeading = 'h6.oxd-text--h6';
    userDropdown = '.oxd-userdropdown-tab';

    verifyDashboard() {
        cy.url({ timeout: 30000 })
            .should('include', '/dashboard/index');

        cy.contains('h6', /^Dashboard$/, {
            timeout: 20000
        }).should('be.visible');
    }

    verifyDashboardWidgets() {
        const widgets = [
            'Time at Work',
            'My Actions',
            'Quick Launch',
            'Buzz Latest Posts',
            'Employees on Leave Today',
            'Employee Distribution by Sub Unit',
            'Employee Distribution by Location'
        ];

        widgets.forEach((widget) => {
            cy.contains(widget, { timeout: 20000 })
                .should('be.visible');
        });
    }

    verifyDashboardURL() {
        cy.url().should('include', '/dashboard/index');
    }

    verifyNavigationModules() {
        const modules = [
            'Admin',
            'PIM',
            'Leave',
            'Time',
            'Recruitment',
            'My Info',
            'Performance',
            'Dashboard',
            'Directory',
            'Maintenance',
            'Claim',
            'Buzz'
        ];

        modules.forEach((module) => {
            cy.contains('.oxd-main-menu-item', module)
                .should('be.visible');
        });
    }

    clickPIM() {
        cy.contains('.oxd-main-menu-item', 'PIM')
            .should('be.visible')
            .click();

        cy.url().should('include', '/pim/');
        cy.get('body').then(($body) => {
    cy.log('PIM page content:');

    cy.get('h5').each(($heading) => {
        cy.log($heading.text());
    });
});
    }
    clickAdmin() {
        cy.contains('.oxd-main-menu-item', 'Admin')
            .should('be.visible')
            .click();

        cy.url().should('include', '/admin/');
    }

    logout() {
    cy.get('.oxd-userdropdown-tab')
        .should('be.visible')
        .click()

    cy.contains('.oxd-userdropdown-link', 'Logout')
        .should('be.visible')
        .click()
}

verifyLoginPage() {
    cy.get('input[name="username"]')
        .should('be.visible')

    cy.get('input[name="password"]')
        .should('be.visible')

    cy.get('button[type="submit"]')
        .should('be.visible')
}

    searchDashboardMenu(menuName) {
        cy.get('input[placeholder="Search"]')
            .should('be.visible')
            .clear()
            .type(menuName);

        cy.contains('.oxd-main-menu-item', menuName)
            .should('be.visible');
    }

    verifyProfileDropdown() {
        cy.get('.oxd-userdropdown-tab')
            .should('be.visible')
            .click();

        cy.get('.oxd-userdropdown-link')
            .should('be.visible');
    }

    verifySessionExpiration() {
        cy.clearCookies();

        cy.visit('/web/index.php/dashboard/index');

        cy.url().should('include', '/auth/login');

        cy.get('input[name="username"]')
            .should('be.visible');
    }

    verifyDistributionCharts() {
        cy.contains('Employee Distribution by Sub Unit')
            .should('be.visible');

        cy.contains('Employee Distribution by Location')
            .should('be.visible');
    }

    verifyQuickLaunchOptions() {
        const options = [
            'Assign Leave',
            'Leave List',
            'Timesheets',
            'Apply Leave',
            'My Leave',
            'My Timesheet'
        ];

        options.forEach((option) => {
            cy.contains(option).should('be.visible');
        });
    }

}

export default DashboardPage;
