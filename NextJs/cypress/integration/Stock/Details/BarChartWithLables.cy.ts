
describe('BarChartWithLables', () => {
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}/stock/iro1fold0001`);
        cy.wait(1000);  
    });
  
    it('should render the chart container', () => {
        cy.get('#return').should('be.visible');
      });
    
      it('should render the top-list with series data labels', () => {
        cy.get('[data-testid="top-list"]', { timeout: 10000 }).should('be.visible');
        
        cy.get('[data-testid="top-list"]').find('span').each(($el) => {
          cy.wrap($el).should('be.visible');
        });
      });
    });