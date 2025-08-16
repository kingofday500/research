import { convertPersianDigits } from "../../../utils/date";

describe('Compare Asset Composition', () => {
    const switchBubble = "show-in-bubbles";
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundCompare')}`);
        cy.getByTestId("compare-type-ترکیب دارایی").click();
        cy.wait(1000);

    });
    it('check compatible value in form data by column Date in table', () => {
        cy.getByTestId("date-cell").each($cell => {
            cy.wrap($cell).invoke("text").then((tableDate) => {
                cy.getByTestId("dateRange").find("input").last().invoke('val')
                    .then((inputValue) => {
                        expect(inputValue.trim()).to.equal(convertPersianDigits(tableDate.trim()));
                    });
            });
        })
    });
    it('Check the bubble state', () => {
        cy.getByTestId(switchBubble).check();

        cy.getByTestId("circle-shape").should("have.length.at.least", 1);
    });

    it('Check the data for sorting.', () => {
        cy.getByTestId(switchBubble).check();
        cy.getByTestId('header-cell-1').click()
        cy.getByTestId('column-1').findByTestId("circle-shape").each($bubble => {
            cy.get($bubble).trigger("mouseover")
        });
        cy.get(".tooltip-tip").invoke("text").then($text => {
            cy.wrap($text.split("%").map((item: string) => Number(item.replace("/", "."))).filter((item: number) => !isNaN(item))).then((numbers) => {
                cy.log(`Filtered Numbers: ${numbers}`);

                const isSorted = numbers.every((val: number, i: number, arr: number[]) => !i || arr[i - 1] >= val);

                cy.log(`Is Sorted: ${isSorted}`);
                expect(isSorted, "Check if sorted from highest to lowest").to.be.true;
            });
        })
    });

    it('Check the data for sorting.', () => {
        cy.getByTestId(switchBubble).uncheck();
        cy.getByTestId('header-cell-1').click()
        cy.getByTestId('column-1').findByTestId("cell-asset").invoke("text").then($text => {
            cy.wrap($text.split("%").map((item: string) => Number(item.replace("/", "."))).filter((item: number) => !isNaN(item))).then((numbers) => {
                cy.log(`Filtered Numbers: ${numbers}`);

                const isSorted = numbers.every((val: number, i: number, arr: number[]) => !i || arr[i - 1] >= val);

                cy.log(`Is Sorted: ${isSorted}`);
                expect(isSorted, "Check if sorted from highest to lowest").to.be.true;
            });
        })
    });

});
