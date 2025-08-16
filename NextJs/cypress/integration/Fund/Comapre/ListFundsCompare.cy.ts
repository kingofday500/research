
describe('Compare ListFundsCompare', () => {
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundCompare')}`);
        cy.wait(1000)
        cy.getByTestId("fund-item").eq(2).findByTestId("removed-item").click()
    });

    it('search and  Selected and added new fund and removed for compare.', () => {
        const modalAddFund = "fund-search-modal"
        const nameFindInSideBar = "name-fund"
        const addFundBtn = "added-fund-btn"
        const fundItemSearched = "fund-item-searched"
        const listSelectedFund = "list-selected-fund"
        cy.getByTestId(addFundBtn).click()

        // search
        cy.getByTestId(modalAddFund).find("input").type("یکم نیکوکاری آگاه");

        // check for contain and click for add in list
        cy.getByTestId("fund-item-searched").should("contain", "یکم نیکوکاری آگاه").click()


        // check item in list
        cy.getByTestId(listSelectedFund)
            .findByTestId(nameFindInSideBar)
            .should("contain", "یکم نیکوکاری آگاه")
            .then($elements => {
                const textContent = $elements.text();
                cy.log(`Text content of name-fund: ${textContent}`);
            });


        //removed item
        cy.getByTestId("fund-item")
            .filter(':contains("یکم نیکوکاری آگاه")')
            .findByTestId("removed-item")
            .click();
        cy.getByTestId(listSelectedFund)
            .findByTestId(nameFindInSideBar)
            .should("not.contain", "یکم نیکوکاری آگاه")
            .then($elements => {
                const textContent = $elements.text();
                cy.log(`Text content of name-fund: ${textContent}`);
            });



        // Check the addition limit in the comparison and prevent duplicate items
        cy.getByTestId("fund-item").its("length").then(initialLength => {

            cy.getByTestId(addFundBtn).should("be.visible").click();


            cy.getByTestId(fundItemSearched).should("exist");
            cy.getByTestId(fundItemSearched).filter(':contains("زمرد آگاه")').then($el => {

                cy.getByTestId("fund-item").then($fundItems => {
                    const alreadyExists = [...$fundItems].some(item => item.textContent.includes("زمرد آگاه"));

                    if (!alreadyExists && initialLength < 5) {

                        cy.wrap($el).click();

                        cy.getByTestId("fund-item").should("have.length", initialLength + 1);
                    } else if (alreadyExists) {

                        cy.getByTestId("fund-item").should("have.length", initialLength);
                    } else {

                        cy.getByTestId("fund-item").should("have.length", 5);
                    }
                });
            });
        });
    });
});
