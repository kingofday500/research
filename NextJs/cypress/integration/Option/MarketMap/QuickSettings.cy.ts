import BaseInfo from '../../../../config/api/realData/optionMarketMap.json';
describe('Quick settings for heatmap', () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('optionMarketMap')}`);
    // cy.get(".objects-tab-test").find("button").eq(1).click();
    // cy.wait(500);
  });
  BaseInfo.heatMap.quickSettings.forEach((x) => {
    const id = `#id${x.sizeKey ? `-${x.sizeKey}` : ''}-${x.showCaseKey}`;
    const showCase = BaseInfo.showCaseOptions.find(
      (opt) => opt.key === x.showCaseKey
    );
    const size = BaseInfo.sizeOptions.find((opt) => opt.key === x.sizeKey);
    it(`is ${x.title} quick setting works`, () => {
      cy.get(id).should('exist').click();
      expect(showCase).to.not.be.undefined;
      expect(size).to.not.be.undefined;
      const allowedTexts = showCase?.legends.map((x) => x.title);
      cy.get('[data-e2e-id="heat-map-legend"]').each(($el) => {
        const buttonText = $el.text().trim();
        expect(allowedTexts).to.include(buttonText);
      });
      cy.getByTestId('size-select').should('contain', size!.value);
      cy.getByTestId('showcase-select').should('contain', showCase!.value);
    });
  });
});
