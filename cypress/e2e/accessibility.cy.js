describe('OrangeHRM Accessibility Testing', () => {
  it('should check accessibility violations on login page', () => {
    cy.visit('/web/index.php/auth/login');
    cy.injectAxeCore();
    cy.window().then((window) => {
      window.axe.run(window.document).then((results) => {
        cy.log('Accessibility violations: ' + results.violations.length);
        results.violations.forEach((violation) => {
          cy.log(violation.id + ': ' + violation.description);
        });
        expect(results.violations).to.have.length(0);
      });
    });
  });
});