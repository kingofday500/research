describe('Compare Returns', () => {
  const firstSeries = '.highcharts-series-0'; // آرمان کارآفرین
  const secondSeries = '.highcharts-series-1'; // اتحاد آرمان اقتصاد

  const firstRow = '[data-e2e-id="آرمان کارآفرین"]'; // آرمان کارآفرین
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundCompare')}`);
    cy.getByTestId('compare-type-بازدهی').click();
    cy.wait(1000);
  });
  it('Check equal Column count by column list table', () => {
    cy.get(firstRow)
      .find('li')
      .then(($liElements) => {
        const filteredLi = [...$liElements].filter(
          (el) => el.innerText.trim().length > 3
        );
        const filteredCount = filteredLi.length;
        cy.get(firstSeries).find('path').should('have.length', filteredCount);
      });
  });
  it('Compare data tooltip by list data under the chart', () => {
    cy.get(firstSeries).find('path').eq(0).trigger('mouseover');

    cy.get('.highcharts-tooltip .custom-tooltip')
      .find('span')
      .each(($el, idx) => {
        cy.wrap($el)
          .invoke('text')
          .then((tooltipText) => {
            cy.get(`[data-testid="cell-0"]`)
              .eq(Number(idx))
              .invoke('text')
              .then((cellText) => {
                expect(tooltipText.trim()).to.eq(cellText.trim());
              });
          });
      });

    cy.get(firstSeries).find('path').eq(2).trigger('mouseover');

    cy.get('.highcharts-tooltip .custom-tooltip')
      .find('span')
      .each(($el, idx) => {
        cy.wrap($el)
          .invoke('text')
          .then((tooltipText) => {
            cy.get(`[data-testid="cell-2"]`)
              .eq(Number(idx))
              .invoke('text')
              .then((cellText) => {
                expect(tooltipText.trim()).to.eq(cellText.trim());
              });
          });
      });
  });

  it('check legend for show and hide series and change visibility checkBox series', () => {
    cy.getByTestId('legend-آرمان کارآفرین').click();
    cy.get(firstRow).find("input[type='checkbox']").should('not.be.checked');

    cy.get(secondSeries).find('path').eq(0).trigger('mouseover');

    cy.get("[data-e2e-id='اتحاد آرمان اقتصاد']")
      .findByTestId('cell-0')
      .invoke('text')
      .then((cellText) => {
        cy.get('.highcharts-tooltip .custom-tooltip').find('span').eq(0)
          .invoke('text')
          .then((tooltipText) => {
            const normalize = (str: string) => str.trim().replace(/\s+/g, ' ');
            expect(normalize(cellText)).to.eq(normalize(tooltipText));
          });
      });
  });
});
