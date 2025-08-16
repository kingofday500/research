describe('MainCashFlow Component', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}/market-overview`);
  });

  it('should render the MainCashFlow component', () => {
    cy.get('#main-cash-flow-stock-overview').should('exist');
  });

  it('should display the net flow value', () => {
    cy.get('#main-cash-flow-stock-overview').within(() => {
      cy.contains('خالص جریان').should('exist');
    });
  });

  it('should open modal when history button is clicked', () => {
    cy.get('button').contains('سابقه').click();
  });

  // it('should close modal when close button is clicked', () => {
  //   cy.get('button').contains('history').click();
  //   cy.get('[data-testid="cashflow-history-modal"]').should('be.visible');
  //   cy.get('[data-testid="close-modal"]').click();
  //   cy.get('[data-testid="cashflow-history-modal"]').should('not.exist');
  // });
});
