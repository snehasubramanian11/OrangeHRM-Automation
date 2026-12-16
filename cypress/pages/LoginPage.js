class LoginPage {
    username = '[name="username"]';
    password = '[name="password"]';
    loginButton = 'button[type="submit"]';
    loginUrl = '/web/index.php/auth/login';
    visit() {
        cy.visit(this.loginUrl);
    }
    enterUsername(username) {
        cy.get(this.username).clear();

        if (username !== '') {
            cy.get(this.username).type(username);
        }
    }
    enterPassword(password) {
        cy.get(this.password).clear();

        if (password !== '') {
            cy.get(this.password).type(password);
        }
    }
    clickLogin() {
        cy.get(this.loginButton).click();
    }
    login(username, password) {
    this.visit();
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
}
   
verifyLoginError() {
    cy.get('.oxd-alert-content-text', {
        timeout: 15000
    })
        .should('be.visible')
        .invoke('text')
        .should('not.be.empty');
}
    verifyRequiredMessage() {
        cy.contains('Required')
            .should('be.visible');
    }
    verifyLoginPage() {
        cy.get(this.username).should('be.visible');
        cy.get(this.password).should('be.visible');
        cy.get(this.loginButton).should('be.visible');
    }
    verifyUsernameVisible() {
        cy.get(this.username)
            .should('be.visible');
    }
    verifyPasswordVisible() {
        cy.get(this.password)
            .should('be.visible');
    }
    verifyPasswordMasked() {
        cy.get(this.password)
            .should('have.attr', 'type', 'password');
    }
    verifyLoginButton() {
        cy.get(this.loginButton)
            .should('be.visible')
            .and('be.enabled');
    }
    verifyLogo() {
        cy.get('.orangehrm-login-branding img')
            .should('be.visible');
    }
    clickForgotPassword() {
        cy.contains('Forgot your password?')
            .click();
    }
    verifyLoginUrl() {
        cy.url().should('include', this.loginUrl);
    }

}

export default LoginPage;
