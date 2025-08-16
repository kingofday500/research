describe('Added to compare List', () => {
  const mainCell = 'screener-record';
  const toast = '.toasts-wrapper';
  const wrapperAvatar = '#wrapper-avatars';
  const avatarItem = 'avatar-item';
  const checkBoxCompare = "input[type='checkbox']";

  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`);
    cy.get('.introjs-tooltipbuttons').click();
  });
  it('Checking selected funds in comparison', () => {
    cy.getByTestId(mainCell).find(checkBoxCompare).forceCheck();
    cy.get(toast).should(
      'include.text',
      'امکان مقایسه بیش از 5 صندوق وجود ندارد'
    );
    cy.get(wrapperAvatar).should('include.text', '5');
    cy.get(wrapperAvatar).findByTestId(avatarItem).should('have.length', 5);
  });
});
