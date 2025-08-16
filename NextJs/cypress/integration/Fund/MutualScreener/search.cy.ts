describe('Working of the search filter  in screener', () => {
    const searchInput = "fs-search-input";
    const mainCell = "screener-record";
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`);
        cy.get('.introjs-tooltipbuttons').click();
    });
    it('Data Screener filtering based on fund strategy', () => {
        cy.getByTestId(searchInput).type("آگاه");
        cy.wait(500);
        cy.getByTestId(mainCell).each(($el) => {
            cy.log($el)
            cy.wrap($el).should('include.text', 'آگاه');
        });

        cy.getByTestId(searchInput).clear().type("آگا")
        cy.wait(500);
        cy.getByTestId(mainCell).each(($el) => {
            cy.log($el)
            cy.wrap($el).should('include.text', 'آگاه');
        });
        cy.getByTestId(searchInput).clear().type("مفید")
        cy.wait(500);
        cy.getByTestId(mainCell).each(($el) => {
            cy.log($el)
            cy.wrap($el).should('include.text', 'مفید');
        });

    });

    it('Managing and converting letters to Persian when the users keyboard is in English', () => {
        cy.getByTestId(searchInput).type("H'hi");
        cy.wait(500);
        cy.getByTestId(mainCell).each(($el) => {
            cy.log($el)
            cy.wrap($el).should('include.text', 'آگاه');
        });

    });
});