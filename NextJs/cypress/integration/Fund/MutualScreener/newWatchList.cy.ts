describe('Add new custom Column to screener', () => {
    const nameWatchList = "New Column"
    const mainCell = 'screener-record';
    const confirmBtn = "newWatchList-modal .footer button";
    const contentAgGrid = ".ag-react-container";
    const addStarItemsModal = "addStarItemsModal .modal-body";
    const changeNameModalModal = "change-name-modal .modal-body";
    const customWatchListBtn = ".tab-buttons button[type='user']"
    const popUpCustomWatchList = 'popUp-Custom-watchList'
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`);
        cy.get('.introjs-tooltipbuttons').click();
        const newWatchListBtn = "[data-testid='newWatchList-btn']";
        const newWatchListInput = "[data-testid='newWatchList-input']";
        const addStarItemsConfirmBtn = "[data-testid='addStarredItem-confirm-btn']";

        // charity
        cy.get(newWatchListBtn).click();
        cy.get(newWatchListInput).type(nameWatchList);
        cy.getByTestId(confirmBtn).click();
        cy.wait(500)
        cy.get(contentAgGrid).should("include.text", "به دیده‌بانتان صندوق اضافه کنید. برای جستجو و اضافه کردن صندوق، دکمه‌ی زیر را انتخاب کنید.")

        cy.get(`${contentAgGrid} button`).click()

        cy.getByTestId(`${addStarItemsModal} input[type='text']`).click().type("آگاه")
        cy.getByTestId(`${addStarItemsModal} li[role="checkbox"]`).click({ multiple: true });
        cy.get(addStarItemsConfirmBtn).click()

        cy.wait(300)
        // cy.get()
        cy.get(customWatchListBtn).should("include.text", nameWatchList)
        cy.getByTestId(mainCell).each(($el) => {
            cy.wrap($el).should('include.text', 'آگاه');

        });

    });
    it('Removed fund in watch list', () => {
        const archiveBtn = 'a[aria-label="آرشیو"]';
        cy.getByTestId(mainCell).eq(0).find("a").invoke("text").then((contentFirstMainCell) => {
            cy.getByTestId(mainCell).eq(0).find(archiveBtn).click();

            cy.getByTestId(mainCell).each(($el) => {
                cy.wrap($el).find("a").invoke("text").then((cellText) => {
                    cy.log(`مقدار درون سلول: ${cellText}, مقدار اولیه: ${contentFirstMainCell}`);
                    cy.wrap($el).should('not.include.text', contentFirstMainCell);
                });
            });
        });
    });

    it('Checking the display and adding a fund', () => {
        cy.get(customWatchListBtn).last().find("span").click();
        cy.getByTestId(popUpCustomWatchList).find("button").eq(0).click()

        cy.getByTestId(addStarItemsModal).should("exist")

    });
    it('Change name  Watch list item', () => {
        const newName = "Change Name Column"
        cy.get(customWatchListBtn).last().find("span").click();
        cy.getByTestId(popUpCustomWatchList).find("button").eq(1).click()

        cy.getByTestId(`${changeNameModalModal} input`).type(newName)
        cy.getByTestId(`${changeNameModalModal} button`).eq(1).click()
        cy.get(customWatchListBtn).should("include.text", newName)

    });

    it('Delete  Watch list item', () => {
        const deleteWatchListModal = '[data-testid="delete-watchList-modal"]'

        cy.get(customWatchListBtn).last().find("span").click();
        cy.getByTestId(popUpCustomWatchList).find("button").eq(2).click()

        cy.get(`${deleteWatchListModal} .footer button`).eq(1).click()
        cy.get('.tab-buttons button').should("not.include.text", nameWatchList)
    });

});