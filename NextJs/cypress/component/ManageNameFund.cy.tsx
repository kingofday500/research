import { mount } from 'cypress/react';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';

describe('ManageNameFund Component', () => {
  it("returns '-' when fundData is undefined", () => {
    mount(<ManageNameFund fundData={undefined} />);
    cy.contains('-')
      .invoke('text')
      .then((actualText) => {
        cy.log('Actual Text:', actualText);
        console.log('Actual Text:', actualText);
        expect(actualText.trim()).to.eq('-');
      });
  });

  it('returns nickname or name for non-ETF fund', () => {
    const fundData = {
      name: 'زمرد آگاه',
      nickName: 'زمرد',
      isEtf: false,
    };
    mount(<ManageNameFund fundData={fundData} />);
    cy.contains('زمرد')
      .invoke('text')
      .then((actualText) => {
        cy.log('Actual Text:', actualText);
        console.log('Actual Text:', actualText);
        expect(actualText.trim()).to.eq('زمرد');
      });
  });

  it('returns full name with symbol for ETF when justShowFundSymbol is false', () => {
    const fundData = {
      name: 'هستی بخش آگاه',
      nickName: 'هستی',
      symbol: 'آگاس',
      isEtf: true,
    };
    mount(<ManageNameFund fundData={fundData} justShowFundSymbol={false} />);
    cy.contains('هستی (آگاس)')
      .invoke('text')
      .then((actualText) => {
        cy.log('Actual Text:', actualText);
        console.log('Actual Text:', actualText);
        expect(actualText.trim()).to.eq('هستی (آگاس)');
      });
  });

  it('returns only symbol for ETF when justShowFundSymbol is true', () => {
    const fundData = {
      name: 'هستی بخش آگاه',
      symbol: 'آگاس',
      isEtf: true,
    };
    mount(<ManageNameFund fundData={fundData} justShowFundSymbol={true} />);
    cy.contains('آگاس')
      .invoke('text')
      .then((actualText) => {
        cy.log('Actual Text:', actualText);
        console.log('Actual Text:', actualText);
        expect(actualText.trim()).to.eq('آگاس');
      });
  });

  it('falls back to name when nickName is undefined', () => {
    const fundData = {
      name: 'زمرد آگاه',
      isEtf: false,
    };
    mount(<ManageNameFund fundData={fundData} />);
    cy.contains('زمرد آگاه')
      .invoke('text')
      .then((actualText) => {
        cy.log('Actual Text:', actualText);
        console.log('Actual Text:', actualText);
        expect(actualText.trim()).to.eq('زمرد آگاه');
      });
  });

  it('returns nickname or name without symbol for ETF when symbol is undefined', () => {
    const fundData = {
      name: 'هستی بخش آگاه',
      nickName: 'هستی',
      isEtf: true,
    };
    mount(<ManageNameFund fundData={fundData} justShowFundSymbol={false} />);
    cy.contains('هستی')
      .invoke('text')
      .then((actualText) => {
        cy.log('Actual Text:', actualText);
        console.log('Actual Text:', actualText);
      });
  });
});
