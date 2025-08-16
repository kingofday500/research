describe('A types of strategies', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`);
    cy.get('.introjs-tooltipbuttons').click();
  });
  it('Data Screener filtering based on fund strategy', () => {
    const strategiesModalBtn = "btn-strategies-modal";
    const charityItem = "strategy-type-نیکوکاری";
    const indexesItem = "strategy-type-شاخصی";
    const fundTypeCell = 'FundTypeCode-cell';

    // charity
    cy.getByTestId(strategiesModalBtn).filter(':visible').click();
    cy.getByTestId(charityItem).click();
    cy.getByTestId(fundTypeCell).each(($cell) => {
      const text = $cell.text();
      expect(text).to.include('نیکوکاری');
    });

    // indexes
    cy.getByTestId(strategiesModalBtn).filter(':visible').click();
    cy.getByTestId(indexesItem).click();
    cy.getByTestId(fundTypeCell).each(($cell) => {
      const text = $cell.text();
      expect(text).to.include('شاخصی');
    });
  });
});