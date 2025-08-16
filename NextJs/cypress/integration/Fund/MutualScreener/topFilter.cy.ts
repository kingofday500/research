
describe('top filter fund mutual screener', () => {
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`)
        cy.get('.introjs-tooltipbuttons').click();
    });

    it('Data Screener filtering based on fixedIncome', () => {
        const fixedIncomeBtn = cy.getByTestId("top-filter-0");
        fixedIncomeBtn.click({ force: true });
        cy.wait(1000);
        const fundTypeCells = cy.getByTestId('FundTypeCode-cell')

        fundTypeCells.each(($el) => {
            cy.wrap($el).should('include.text', 'درآمد ثابت');
        });

    });

    it('Data Screener filtering based on stock', () => {
        const stockBtn = cy.getByTestId('top-filter-1');
        stockBtn.click({ force: true });
        cy.wait(1000);
        const fundTypeCells = cy.getByTestId('FundTypeCode-cell')

        fundTypeCells.each(($el) => {
            cy.wrap($el).should('include.text', 'سهامی');
        });

    });
    it('Data Screener filtering based on stock', () => {
        const commodityBtn = cy.getByTestId('top-filter-2');
        commodityBtn.click({ force: true });
        cy.wait(1000);
        const fundTypeCells = cy.getByTestId('FundTypeCode-cell')

        fundTypeCells.each(($el) => {
            cy.wrap($el).should('include.text', 'کالایی');
        });

    });
});