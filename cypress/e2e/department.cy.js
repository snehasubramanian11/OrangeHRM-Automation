describe('UI - Department Module', () => {
  beforeEach(() => {
    cy.loginUI();
  });
  it('should open the Admin module', () => {
    cy.visit('/web/index.php/admin/viewSystemUsers');
    cy.get('body').should('be.visible');
    cy.url().should('include', '/admin/');
  });
});
