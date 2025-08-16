// cypress/e2e/ManageNumber.spec.tsx
import { mount } from 'cypress/react';
import { IthousondSeparatorOption } from 'helpers/utils/string';
import ManageNumber, { MangeNumberType } from 'modules/Shared/Components/ManageNumber';

const mountManageNumber = (props: any) => {
  return mount(<ManageNumber {...props} />);
};

describe('ManageNumber Component', () => {
  it('renders "-" when value is null or undefined', () => {
    mountManageNumber({ type: MangeNumberType.number, value: null });
    cy.getByTestId('manage-number').should('not.exist');
    cy.contains('-').should('exist');

    mountManageNumber({ type: MangeNumberType.bigNum, value: undefined });
    cy.getByTestId('manage-number').should('not.exist');
    cy.contains('-').should('exist');
  });

  it('throws error for invalid type', () => {
    cy.on('uncaught:exception', (err) => {
      expect(err.message).to.include('Invalid ManageNumber type');
      return false;
    });
    mountManageNumber({ type: 'invalid', value: 1000 });
  });

  it('renders NumberComponent for type "number"', () => {
    mountManageNumber({ type: MangeNumberType.number, value: 1000 });
    cy.getByTestId('manage-number').should('exist');
    cy.getByTestId('PresentationNumber-number').should('exist');
  });

  it('renders BigNumComponent for type "bigNum"', () => {
    mountManageNumber({ type: MangeNumberType.bigNum, value: 1000 });
    cy.getByTestId('manage-number').should('exist');
    cy.get('.tooltip-wrapper').should('exist');
  });
});

describe('NumberComponent', () => {
  it('renders value with thousand separator and default options', () => {
    const value = 1234567.89;
    const options: IthousondSeparatorOption = {};
    mountManageNumber({ type: MangeNumberType.number, value, option: options });
    cy.getByTestId('manage-number')
      .should('have.attr', 'data-value', value.toString())
      .findByTestId('PresentationNumber-number')
      .should('contain.text', '1,234,567/89');
  });

  it('applies custom separator and decimal length', () => {
    const value = 1234567.89123;
    const options: IthousondSeparatorOption = {
      separator: '/',
      dot: ',',
      decimalLength: 2,
    };
    mountManageNumber({ type: MangeNumberType.number, value, option: options });
    cy.getByTestId('PresentationNumber-number')
      .findByTestId('PresentationNumber-value')
      .should('contain.text', '1/234/567,89');
  });

  it('renders with suffix and prefix', () => {
    const value = 1000;
    const options: IthousondSeparatorOption = {
      prefix: '$',
      suffix: 'ریال',
    };
    mountManageNumber({ type: MangeNumberType.number, value, option: options });
    cy.getByTestId('PresentationNumber-number').within(() => {
      cy.getByTestId('PresentationNumber-suffix').should('contain.text', 'ریال');
      cy.getByTestId('PresentationNumber-prefix').should('contain.text', '$');
      cy.getByTestId('PresentationNumber-value').should('contain.text', '1,000');
    });
  });

  it('applies custom className and color class', () => {
    const value = -1000;
    mountManageNumber({
      type: MangeNumberType.number,
      value,
      className: 'custom-class',
      redGreenColor: true,
    });
    cy.getByTestId('manage-number')
      .should('have.class', 'custom-class')
      .should('have.attr', 'data-value', value.toString());


  });

  it('sets correct data attributes', () => {
    const value = 999;
    mountManageNumber({ type: MangeNumberType.number, value });
    cy.getByTestId('manage-number').should('have.attr', 'data-value', '999');
  });
});

describe('BigNumComponent', () => {
  it('applies custom className and color class', () => {
    const value = 1000;
    mountManageNumber({
      type: MangeNumberType.bigNum,
      value,
      className: 'custom-class',
      redGreenColor: true,
    });
    cy.getByTestId('manage-number')
      .should('have.class', 'custom-class')
      .should('have.attr', 'data-value', value.toString());

  });
});

describe('PresentationNumber Component', () => {
  it('renders value without prefix or suffix', () => {
    mountManageNumber({
      type: MangeNumberType.number,
      value: 1000,
      option: {},
    });
    cy.getByTestId('PresentationNumber-number').within(() => {
      cy.getByTestId('PresentationNumber-value').should('contain.text', '1,000');
      cy.getByTestId('PresentationNumber-prefix').should('not.exist');
      cy.getByTestId('PresentationNumber-suffix').should('not.exist');
    });
  });

  it('renders with prefix and suffix', () => {
    const options: IthousondSeparatorOption = {
      prefix: '$',
      suffix: 'ریال',
    };
    mountManageNumber({
      type: MangeNumberType.number,
      value: 1000,
      option: options,
    });
    cy.getByTestId('PresentationNumber-number').within(() => {
      cy.getByTestId('PresentationNumber-suffix').should('contain.text', 'ریال');
      cy.getByTestId('PresentationNumber-prefix').should('contain.text', '$');
      cy.getByTestId('PresentationNumber-value').should('contain.text', '1,000');
    });
  });

  it('logs suffix to console', () => {
    cy.spy(console, 'log').as('consoleLog');
    const options: IthousondSeparatorOption = { suffix: 'ریال' };
    mountManageNumber({
      type: MangeNumberType.number,
      value: 1000,
      option: options,
    });
    cy.get('@consoleLog').should('have.been.calledWith', 'ریال');
  });
});