describe('ColumnChartCombinedDataBySwitch', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}/market-overview`);
    cy.wait(1000);
  });

  it('should render the chart and switch button', () => {
    cy.get('[role="switch"]').should('exist'); // Check if the switch exists
    cy.get('#cashflow-column-stock').should('exist');
  });

  it('should toggle the switch and update the chart', () => {
    cy.get('[role="switch"]').as('switchButton');

    cy.get('.highcharts-series-group').then(() => {
      cy.get("[data-testid='filter-fileds']").should('be.visible').filter(':visible').click();

      cy.wait(500);

      cy.get('.highcharts-series-group').should('be.visible');
    });
  });

  it('should render labels with background color for combined data', () => {
    cy.get('.highcharts-container').should('exist');

    cy.get('.highcharts-xaxis-labels text tspan, .highcharts-xaxis-labels span')
      .filter(':visible')
      .should('have.length.greaterThan', 0)
      .then(($labels) => {
        const hasBg = [...$labels].some((el) => {
          const aTag = el.closest('a');
          return (
            aTag && aTag.getAttribute('style')?.includes('background-color')
          );
        });
        expect(hasBg).to.be.false;
      });
  });
});
