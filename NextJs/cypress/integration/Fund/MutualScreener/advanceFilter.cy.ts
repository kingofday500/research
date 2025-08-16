
import { shamsiToTimestamp } from '../../../utils/date';

describe('advance Filter fund mutual screener', () => {
  const confirmBtn = 'btn-confirm-filters';
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`);
    cy.get('.introjs-tooltipbuttons').click();
    cy.getByTestId('btn-filter-modal').filter(':visible').click();
  });

  it('Data Screener filtering based on fund type', () => {
    const fundType = "[data-column-id='4']";
    const fundTypeCell = 'FundTypeCode-cell';

    cy.get(`${fundType}[data-testid="chcekbox-درآمد ثابت"]`).forceCheck(); //fixeInCome
    cy.getByTestId(confirmBtn).click();

    cy.getByTestId(fundTypeCell).each(($el) => {
      cy.wrap($el).should('include.text', 'درآمد ثابت');
    });

    cy.wait(200);
    cy.getByTestId('btn-filter-modal').filter(':visible').click();
    cy.get(`${fundType}[data-testid="chcekbox-سهامی"]`).forceCheck(); //stock
    cy.getByTestId(confirmBtn).click();

    // Assert that both 'درآمد ثابت' and 'سهامی' are included
    cy.getByTestId(fundTypeCell).each(($el) => {
      cy.wrap($el).should(($cell) => {
        const text = $cell.text();
        expect(text).to.match(/درآمد ثابت|سهامی/); // Use a match for both values
      });
    });
  });

  it('Data Screener filtering based last profit sharing between 20 and 30', () => {
    const numberRange = 'range-filter-آخرین تقسیم سود (موثر سالانه)';
    const UnitProfitEfficientCell = 'UnitProfitEfficient-cell';
    const pushWrapper = 'wrapper-push';
    const oneYearCellHeader =
      '[data-col-name="UnitProfitEfficient"][data-testid="tbl-col-187"]';

    cy.getByTestId(numberRange).find('input[type="text"]').eq(0).clear().type('20'); // from input
    cy.getByTestId(numberRange).find('input[type="text"]').eq(1).clear().type('30'); // to input
    cy.getByTestId(confirmBtn).click();
    cy.wait(200);
    cy.getByTestId('columns-group-تقسیم سود').click();
    cy.wait(200);

    cy.getByTestId(UnitProfitEfficientCell).each(($cell) => {
      cy.wrap($cell)
        .findByTestId(pushWrapper)
        .each(($el) => {
          cy.wrap($el)
            .invoke('attr', 'data-valuenow')
            .then((value) => {
              const numValue = Number(value);
              expect(numValue).to.be.within(20, 30);
            });
        });
    });
    // sorting fir check end data
    cy.get(oneYearCellHeader).click();
    cy.getByTestId(UnitProfitEfficientCell).each(($cell) => {
      cy.wrap($cell)
        .findByTestId(pushWrapper)
        .each(($el) => {
          cy.wrap($el)
            .invoke('attr', 'data-valuenow')
            .then((value) => {
              const numValue = Number(value);
              expect(numValue).to.be.within(20, 30);
            });
        });
    });
  });

  it('Data Screener filtering based profit sharing period', () => {
    const optionList = '.multiselect-options';

    cy.getByTestId('filter-دوره تقسیم سود').find('.input-wrapper').click();
    cy.get(optionList).find('li').eq(1).click();
    cy.getByTestId(confirmBtn).click();
    cy.getByTestId('columns-group-تقسیم سود').click();
    cy.getByTestId('DividendIntervalPeriod-cell').each(($el) => {
      cy.wrap($el).should('include.text', '1 ماه');
    });
  });
  it('Data Screener filtering based activity start Date', () => {
    const minDate = '1402/1/1';
    const maxDate = '1403/12/7';
    const dateRange = 'date-range-filter-آغاز فعالیت';
    const ActivityStartDateCell = '[data-col-name="ActivityStartDate"] label';

    cy.getByTestId(dateRange).find('input').eq(0).type(minDate);
    cy.getByTestId(dateRange).find('input').eq(1).type(maxDate);
    cy.getByTestId(confirmBtn).click();
    cy.wait(200);

    const minGregorian = shamsiToTimestamp(minDate);
    const maxGregorian = shamsiToTimestamp(maxDate);

    cy.get(ActivityStartDateCell).each(($cell) => {
      const cellText = $cell.text();
      const inputGregorian = shamsiToTimestamp(cellText);
      cy.log(cellText, inputGregorian);

      expect(inputGregorian).to.be.greaterThan(minGregorian);
      expect(inputGregorian).to.be.lessThan(maxGregorian);
    });
  });
});
