
describe('top filter fund mutual screener', () => {
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('stockScreener')}`)
        cy.wait(500)
        cy.getByTestId("columns-group-اطلاعات پایه").click()
    });

    it('Big stock', () => {
        cy.getByTestId("top-filter-0").click({ force: true });
        cy.wait(1000)
        cy.getByTestId('MarketCapital-cell').each(($el) => {
            cy.wrap($el).should('include.text', 'بزرگ');
        });

    });

    it('Average stock', () => {
        cy.getByTestId("top-filter-1").click({ force: true });
        cy.wait(1000)
        cy.getByTestId('MarketCapital-cell').each(($el) => {
            cy.wrap($el).should('include.text', 'متوسط');
        });

    });
    it('Small stock', () => {
        cy.getByTestId("top-filter-2").click({ force: true });
        cy.wait(1000)
        cy.getByTestId('MarketCapital-cell').each(($el) => {
            cy.wrap($el).should('include.text', 'کوچک');
        });

    });

});