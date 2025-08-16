/// <reference types="cypress" />

describe('CombinationLineAndCandleChart', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}/market-overview`);
  });

  it('should render the chart container', () => {
    cy.get('#combination-line-and-candle-chart').should('be.visible');
  });

  it('should render the comparison checkbox', () => {
    cy.get("[data-testid='filter-fileds']").should('be.visible');
  });

  it('should show candlestick chart when checkbox is clicked', () => {
    cy.getByTestId('filter-fileds').find('input').should('be.visible').filter(':visible').click();

    cy.get('.data-testid-candlestick')
      .should('exist')
      .invoke('attr', 'visibility', 'visible');

    cy.get('.data-testid-candlestick').should('be.visible');
  });
});
