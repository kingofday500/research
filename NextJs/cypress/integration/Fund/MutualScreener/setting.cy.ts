const inputSettingBtn = 'input-setting';
const listCategorySetting = 'list-category-setting';
const listHeader = '.ag-header-cell';

describe('Setting : search in setting and add column to Ag grid ', () => {
  const listInitSetting = "[data-testid='list-init-setting']";
  const settingBtn = "[data-testid='setting-btn']";

  beforeEach(() => {
    cy.visit(`${Cypress.env('baseUrl')}${Cypress.env('fundScreener')}`);
    cy.get('.introjs-tooltipbuttons').click();
    cy.get(settingBtn).click();
  });
  it('Checking the input setting for the availability of the desired item in the first tab list', () => {
    cy.get(listInitSetting)
      .find('li')
      .eq(2)
      .invoke('text')
      .then((text) => {
        const trimmedText = text.trim();

        cy.getByTestId(inputSettingBtn).type(trimmedText);

        cy.get(listInitSetting)
          .find('li')
          .should('have.length', 1)
          .and('contain', trimmedText);
      });
  });

  it('Checking the input setting for the availability of the desired item in the category  list', () => {
    cy.getByTestId(listCategorySetting)
      .find('li')
      .eq(0)
      .invoke('text')
      .then((text) => {
        const trimmedText = text.trim();

        cy.getByTestId(inputSettingBtn).type(trimmedText);

        cy.getByTestId(listCategorySetting)
          .find('li')
          .should('have.length', 1)
          .and('contain', trimmedText);
      });
  });

  it('Checking column visibility in screener after unchecked all items in settings', () => {
    const settingWrapper = "[data-testid='setting-screener']";

    cy.get(settingWrapper)
      .find("input[type='checkbox']")
      .each(($checkbox) => cy.wrap($checkbox).forceUnCheck());

    // Get all checked, disabled checkboxes and store their names
    cy.get(settingWrapper)
      .find("input[type='checkbox']:disabled:checked")
      .then(($checkedCheckboxes) => {
        const checkedNames = $checkedCheckboxes
          .map((_: any, checkbox: any) => Cypress.$(checkbox).attr('name'))
          .get()
          .sort(); // Sort checkedNames

        // Get all column headers' col-id attributes
        cy.get(listHeader)
          .not('.ag-column-last')
          .then(($headers) => {
            const colIds = $headers
              .map((_: any, header: any) => Cypress.$(header).attr('col-id'))
              .get()
              .sort(); // Sort colIds

            // Compare both sorted arrays
            expect(colIds).to.deep.equal(
              checkedNames,
              'col-ids should match checked names'
            );
          });
      });
  });

  it('Checks if selected category item appears in column headers', () => {
    cy.getByTestId(listCategorySetting)
      .find('li')
      .eq(0)
      .find('input')
      .forceCheck()
      .invoke('attr', 'name')
      .then((nameValue) => {
        cy.get(listHeader)
          .should('exist')
          .then(($headers) => {
            const colIds = [...$headers].map((header) =>
              header.getAttribute('col-id')
            );
            const hasMatch = colIds.includes(nameValue);

            expect(
              hasMatch,
              `Expected col-id list [${colIds.join(', ')}] to include "${nameValue}"`
            ).to.be.true;
          });
      });
  });
});
