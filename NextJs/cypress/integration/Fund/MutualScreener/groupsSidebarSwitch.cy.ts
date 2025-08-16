describe('groupsSidebar - switch includes etf or agah grouping ', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`);
    cy.get('.introjs-tooltipbuttons').click();
  });

  it('Existence of ETFs When the switch case is checked (ETFs)', () => {
    cy.getByTestId('toggle-etf')
      .should('exist')
      .then(($checkbox) => {
        if ($checkbox.is(':checked')) {
          const fundTypeCells = cy.getByTestId("FundTypeCode-cell");
          fundTypeCells.contains('ETF').should('exist');
        }
      });

  });
  it('Non-existence of ETFs When the Switch Case is Unchecked (No ETFs)', () => {
    cy.getByTestId('toggle-etf')
      .should('exist')
      .then(($checkbox) => {
        if ($checkbox.is(':checked')) {
          const fundTypeCells = cy.getByTestId("FundTypeCode-cell");
          cy.wrap($checkbox).forceClick();
          cy.wait(1000);
          fundTypeCells.contains('ETF').should('not.exist');
        }
      });
  });

  it('Existence of Agah fund When the switch case is checked', () => {
    cy.getByTestId("agah-grouping")
      .should('exist')
      .then(($checkbox) => {
        if ($checkbox.is(':checked')) {
          const basicInformationCells = "screener-record";

          cy.getByTestId(basicInformationCells).contains('آگاه').should('exist');
          cy.wrap($checkbox).forceClick();
          cy.wait(1000);
          cy.getByTestId(basicInformationCells).each(($el) => {
            cy.wrap($el).contains('آگاه').should('not.exist');
          });
          // cy.wrap($checkbox).forceClick();
        }
      });
  });
});
