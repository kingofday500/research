
describe('Compare navigator', () => {
    const toolbar = "navigator-compare";
    const activeCompareBtn = "active-compare-btn";

    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundCompare')}`);
        cy.wait(1000)
    });

    it('Go to the next slide and view the screener and go to the previous slide to view the last comparison item.', () => {
        cy.getByTestId(toolbar).find("button[aria-label='اسلاید بعدی مقایسه']").should("exist").forceClick();
        cy.getByTestId(activeCompareBtn).invoke("text").should("include", "اطلاعات دیده‌بان");
        cy.getByTestId(toolbar).find("button[aria-label='اسلاید قبلی مقایسه']").should("exist").click();
        cy.getByTestId(activeCompareBtn).invoke("text").should("include", "خالص ارزش دارایی");
    });
});