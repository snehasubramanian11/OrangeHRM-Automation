
Cypress.Commands.add('login', (username, password) => {

    cy.visit('/web/index.php/auth/login');

    cy.get('[name="username"]')
        .should('be.visible')
        .type(username);

    cy.get('[name="password"]')
        .should('be.visible')
        .type(password);

    cy.get('button[type="submit"]')
        .should('be.enabled')
        .click();

    cy.url({ timeout: 20000 })
        .should('include', '/dashboard/index');

    cy.get('.oxd-main-menu')
        .should('be.visible');

});

Cypress.Commands.add('logout', () => {

    cy.get('.oxd-userdropdown-tab')
        .should('be.visible')
        .click();

    cy.contains('a', 'Logout')
        .should('be.visible')
        .click();

    cy.url()
        .should('include', '/auth/login');

});
