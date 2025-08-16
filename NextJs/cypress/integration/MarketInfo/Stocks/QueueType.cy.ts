
describe('Check queue Type', () => {
    const categoryTab = ".category-tab-test"
    const symbolCell = "symbol-cell";
    const queueTypeAttribute = 'data-queue-type';
    const inputSelect = "queue-types-select"
    const optionsSelect = "queue-types-select-item"


    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('marketInfo')}`);
    });


    it('It is checked that it includes sell queues type(2).', () => {
        cy.get(categoryTab).find("button").last().click();
        cy.getByTestId(inputSelect).click();
        cy.getByTestId(optionsSelect).eq(1).click();

        cy.wait(500)
        cy.getByTestId(symbolCell).each($cell => {
            cy.wrap($cell).should('have.attr', queueTypeAttribute, '2');
        })
    });


    it('It is checked that it includes buy queues type(1).', () => {
        cy.get(categoryTab).find("button").last().click();
        cy.getByTestId(inputSelect).click();
        cy.getByTestId(optionsSelect).eq(2).click();

        cy.wait(500)
        cy.getByTestId(symbolCell).each($cell => {
            cy.wrap($cell).should('have.attr', queueTypeAttribute, '1');
        })
    });

    it('It is checked that it includes all queues type(1) or type(2).', () => {
        cy.get(categoryTab).find('button').last().click();
        cy.wait(1000);
        cy.getByTestId(symbolCell).as('symbolCells');
        cy.get('@symbolCells').each($cell => {
            cy.wrap($cell)
                .should('have.attr', queueTypeAttribute)
                .and('match', /^(1|2)$/);
        });
    });
});