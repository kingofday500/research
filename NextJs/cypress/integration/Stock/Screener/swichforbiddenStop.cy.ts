describe('Checking for successful and forbidden shares when changing the status of the forbiddenStop switch', () => {
    const mainCell = "screener-record"
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('stockScreener')}`);
        cy.getByTestId("tbl-col-5").click()
    });

    it('If active, there must be a prohibited stop share.', () => {
        cy.getByTestId('forbidden-stop-switch').click()
            .should('exist')
            .then(($checkbox) => {
                if ($checkbox.is(':checked')) {
                    const fundTypeCells = cy.getByTestId(mainCell);
                    fundTypeCells.findByTestId("forbidden-stop").should('exist');
                }
            });

    });


    it('If it is not active, there must be no prohibited stop share.', () => {
        cy.getByTestId('forbidden-stop-switch')
            .should('exist')
            .then(($checkbox) => {
                if (!$checkbox.is(':checked')) {
                    const fundTypeCells = cy.getByTestId(mainCell);
                    fundTypeCells.findByTestId("forbidden-stop").should('not.exist');
                }
            });

    });
});
