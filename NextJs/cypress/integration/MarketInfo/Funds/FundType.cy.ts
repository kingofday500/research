describe('Check fund Type', () => {
    const symbolCell = "symbol-cell";
    const inputSelect = "fund-types-select";
    const optionsSelect = "fund-types-select-item";

    const fundTypes = [
        'درآمد ثابت',
        'سهامی',
        'کالایی',
        'سایر'
    ];

    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('marketInfo')}`);
        cy.get(".objects-tab-test").find("button").eq(1).click();
        cy.wait(500);
    });

    fundTypes.forEach((fundType, index) => {
        it(`It is checked that it includes ${fundType}`, () => {
            cy.getByTestId(inputSelect).click();
            cy.getByTestId(optionsSelect).eq(index + 1).click(); // +1  by passe for all
            cy.wait(500);

            if (fundType === 'سایر') {
                cy.getByTestId(symbolCell).each($cell => {
                    const fundTypeAttr = $cell.attr('data-fund-type');
                    expect(fundTypeAttr).not.to.be.oneOf(['درآمد ثابت', 'سهامی', 'کالایی']);
                });
            } else {
                cy.getByTestId(symbolCell).each($cell => {
                    cy.wrap($cell).should('have.attr', 'data-fund-type', fundType);
                });
            }
        });
    });
});
