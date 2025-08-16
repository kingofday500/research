import { FilterTypeEnum } from '../../../../modules/Shared/Models/Screener2';
import BaseInfo from '../../../../config/api/realData/optionMarketMap.json';
import MockData from '../../../../config/api/mockData/option/marketMap/data.json';
describe('Filters', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('optionMarketMap')}`);
    cy.wait(1500);
    cy.getByTestId('btn-toggle-filters-modal').click();
    cy.wait(500);
  });
  it('is filters modal showing up', () => {
    cy.getByTestId('btn-toggle-filters-modal').should('exist');
    cy.getByTestId('filters-modal').should('be.visible');
    cy.get(".modal-operation-title button").click();
  });
  it('is filtering works', () => {
    cy.getByTestId('filters-result-count').should('exist').then(($elm) => {
      const count = parseInt($elm.text());
      const $filterElements = cy.getByTestId('filter-item');
      $filterElements.each(($filterElement, idx) => {
        const relatedFilterIndo = BaseInfo.filtersInfo[idx!];
        cy.wrap($filterElement).should('contain', relatedFilterIndo.title);

        expect(count).to.equal(MockData.data.length);
        switch (relatedFilterIndo.type) {
          case FilterTypeEnum.CheckBox:
          case FilterTypeEnum.ColoredCheckBox:
            {
              const $firstOption =
                cy.wrap($filterElement)
                  .find('label.checkbox-control')
                  .first()
                  .click({ force: true });
              cy.wait(500);
              cy.getByTestId('filters-result-count').should("not.have.text", count);
              $firstOption.click({ force: true });
              break;
            }
          case FilterTypeEnum.NumberRange:
            {
              const $fromInput = cy.wrap($filterElement)
                .find('input')
                .first()
                .clear()
                .type("100000000000");
              cy.wait(500);
              cy.getByTestId('filters-result-count').should("not.have.text", count);
              $fromInput.clear();
              break;
            }
        }
      });

    });
    cy.get(".modal-operation-title button").click();
  });
  it('is saving filers works', () => {
    const firstCheckBoxFilterIdx = BaseInfo.filtersInfo.findIndex(x => x.type === FilterTypeEnum.CheckBox);
    if (firstCheckBoxFilterIdx === -1) return;
    const mySavedFiltersName = 'تست من 1';
    cy.getByTestId('filter-item')
      .eq(firstCheckBoxFilterIdx)
      .find('label.checkbox-control')
      .first()
      .click({ force: true })
      .then(() => {
        cy.wait(500);
        cy.getByTestId('btn-save-filters').should("exist").click();
        cy.wait(500);
        cy
          .get('.modal.save-modal')
          .should("exist")
          .within(() => {
            cy.get('input')
              .should("exist")
              .type(mySavedFiltersName);
            cy.wait(100);
            cy.get('.footer button').should("exist").click();
          })
        cy.getByTestId('btn-toggle-filters-modal').click();
        cy.wait(500);
        cy.getByTestId("saved-filters").click();
        cy.wait(100);
        cy.getByTestId("saved-filters-options")
          .should("exist")
          .contains(".option-content", mySavedFiltersName);
        cy.get(".modal-operation-title button").click();
      });
  })
});
