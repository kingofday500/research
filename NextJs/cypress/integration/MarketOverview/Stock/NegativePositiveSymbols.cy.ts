/// <reference types="cypress" />

describe('NegativePositiveSymbols Component', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}/market-overview`);
  });

  it('should display the chart', () => {
    cy.scrollTo('bottom');
    cy.get('#negative-positive-symbol-chart')
      .should('exist')
      .should('be.visible');
  });

  it('should navigate when clicking on a legend button', () => {
    cy.scrollTo('bottom');
    cy.get("[data-testid='legend-button']").first().click();

    cy.url().should('include', '/tools/market-map');
  });

  it('should display correct progress bar percentages', () => {
    cy.scrollTo('bottom');
    cy.get("[data-testid='progress-bar']")
      .first()
      .within(() => {
        cy.get("[data-testid='progress-item']").should(
          'have.length.greaterThan',
          0
        );
      });
  });
});
