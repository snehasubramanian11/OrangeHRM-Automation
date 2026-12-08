Cypress.Commands.add('injectAxeCore', () => {
  cy.readFile('node_modules/axe-core/axe.min.js').then((axeSource) => {
    cy.window().then((window) => {
      const script = window.document.createElement('script');
      script.textContent = axeSource;
      window.document.head.appendChild(script);
    });
  });
});

import './commands';
import "cypress-mochawesome-reporter/register";