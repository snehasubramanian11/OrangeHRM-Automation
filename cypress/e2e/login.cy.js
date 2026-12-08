import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
describe('OrangeHRM - Login Module Test Suite', () => {
    const loginPage = new LoginPage();
    const dashboardPage = new DashboardPage();
    beforeEach(() => {
        loginPage.visit();
    });
    it('TC01 - Verify login with valid credentials', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.validUser.username,
                data.validUser.password
            );

            dashboardPage.verifyDashboard();
        });
    });

    it('TC02 - Verify successful login redirects to dashboard URL', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.validUser.username,
                data.validUser.password
            );

            cy.url().should('include', '/dashboard/index');
        });
    });
    it('TC03 - Verify login with invalid username and password', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.invalidUser.username,
                data.invalidUser.password
            );

            loginPage.verifyLoginError();
            loginPage.verifyLoginPage();
        });
    });

    it('TC04 - Verify login with empty username and password', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.emptyUser.username,
                data.emptyUser.password
            );

            loginPage.verifyRequiredMessage();
        });
    });


    it('TC05 - Verify login with invalid username and valid password', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.invalidUsername.username,
                data.invalidUsername.password
            );

            loginPage.verifyLoginError();
        });
    });

    it('TC06 - Verify login with valid username and invalid password', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.invalidPassword.username,
                data.invalidPassword.password
            );

            loginPage.verifyLoginError();
        });
    });
    it('TC07 - Verify username with special characters', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.specialCharacterUser.username,
                data.specialCharacterUser.password
            );

            loginPage.verifyLoginError();
        });
    });

    it('TC08 - Verify password with special characters', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.specialCharacterPassword.username,
                data.specialCharacterPassword.password
            );

            loginPage.verifyLoginError();
        });
    });

    it('TC09 - Verify username with leading and trailing spaces', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.spacesUsername.username,
                data.spacesUsername.password
            );
            cy.url().should('include', '/auth/login');
            loginPage.verifyLoginPage();
        });
    });
    it('TC10 - Verify SQL injection in username field', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.sqlInjectionUsername.username,
                data.sqlInjectionUsername.password
            );

            loginPage.verifyLoginError();

            cy.url().should('include', '/auth/login');
        });
    });

    it('TC11 - Verify SQL injection in password field', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.sqlInjectionPassword.username,
                data.sqlInjectionPassword.password
            );

            loginPage.verifyLoginError();

            cy.url().should('include', '/auth/login');
        });
    });

    it('TC12 - Verify XSS payload in username field', () => {

        cy.fixture('loginData').then((data) => {

            loginPage.login(
                data.xssUsername.username,
                data.xssUsername.password
            );

            cy.url().should('include', '/auth/login');
            cy.get('body').should(($body) => {
                expect($body.find('script')).to.have.length(0);
            });

            loginPage.verifyLoginPage();
        });
    });

    it('TC13 - Verify username field visibility', () => {

        cy.get('[name="username"]')
            .should('be.visible');
    });

    it('TC14 - Verify password field visibility', () => {

        cy.get('[name="password"]')
            .should('be.visible');
    });

    it('TC15 - Verify password is masked', () => {

        loginPage.verifyPasswordMasked();
    });

    it('TC16 - Verify login button visibility and enabled status', () => {

        loginPage.verifyLoginButton();
    });

    it('TC17 - Verify OrangeHRM logo visibility', () => {

        loginPage.verifyLogo();
    });

    it('TC18 - Verify forgot password navigation', () => {

        loginPage.clickForgotPassword();

        cy.url().should(
            'include',
            '/auth/requestPasswordResetCode'
        );

        cy.contains('Reset Password')
            .should('be.visible');
    });


    it('TC19 - Verify login page after browser refresh', () => {

        cy.reload();

        loginPage.verifyLoginPage();
    });

    it('TC20 - Verify direct dashboard access without authentication', () => {

        cy.visit('/web/index.php/dashboard/index');

        cy.url().should('include', '/auth/login');

        loginPage.verifyLoginPage();
    });
    it('TC21 - Verify logout after successful login', () => {
        cy.fixture('loginData').then((data) => {
            loginPage.login(
                data.validUser.username,
                data.validUser.password
            );
            dashboardPage.verifyDashboard();
            dashboardPage.logout();
            dashboardPage.verifyLoginPage();
        });
    });
    it('TC22 - Verify dashboard is inaccessible after logout', () => {
        cy.fixture('loginData').then((data) => {
            loginPage.login(
                data.validUser.username,
                data.validUser.password
            );
            dashboardPage.verifyDashboard();
            dashboardPage.logout();
            dashboardPage.verifyLoginPage();
            cy.visit('/web/index.php/dashboard/index');
            cy.url().should('include', '/auth/login');
        });
    });
    
it('TC23 - Verify application behavior when network fails during login', () => {
    cy.intercept('POST', '**/auth/validate', {
        forceNetworkError: true
    }).as('loginNetworkFailure');

    loginPage.enterUsername('Admin');
    loginPage.enterPassword('admin123');
    loginPage.clickLogin();

    cy.wait('@loginNetworkFailure')
        .should((interception) => {
            expect(interception.error).to.exist;
        });
    });
    
it('TC24 - Verify application handles multiple invalid login attempts', () => {

    const username = 'InvalidUser123';
    const password = 'WrongPassword123';

    for (let i = 1; i <= 3; i++) {

        cy.log(`Invalid login attempt: ${i}`);

        // Enter username
        cy.get('input[name="username"]')
            .should('be.visible')
            .and('be.enabled');

        cy.get('input[name="username"]').clear();

        cy.get('input[name="username"]').type(username);

        // Enter password
        cy.get('input[name="password"]')
            .should('be.visible')
            .and('be.enabled');

        cy.get('input[name="password"]').clear();

        cy.get('input[name="password"]').type(password);

        // Click login
        cy.get('button[type="submit"]')
            .should('be.enabled')
            .click();

        // Verify invalid credentials message
        cy.get('.oxd-alert-content-text')
            .should('be.visible')
            .and('contain.text', 'Invalid credentials');

        cy.log(`Invalid login attempt ${i} completed`);

        // Verify login form is available for another attempt
        if (i < 3) {
            cy.get('input[name="username"]')
                .should('be.visible')
                .and('be.enabled');
        }
    }

});

});
