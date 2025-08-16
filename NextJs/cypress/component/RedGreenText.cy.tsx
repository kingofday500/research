import RedGreenText from 'modules/Shared/Components/RedGreenText';

describe('RedGreenText Component', () => {
  it('renders green text when value is positive', () => {
    cy.mount(
      <RedGreenText value={100}>Positive</RedGreenText>
    );

    cy.get('span')
      .should('have.class', 'red-green-text')
      .and('have.class', 'green')
      .and('not.have.class', 'red')
      .and('contain.text', 'Positive');
  });

  it('renders red text when value is negative', () => {
    cy.mount(
      <RedGreenText value={-50}>Negative</RedGreenText>
    );

    cy.get('span')
      .should('have.class', 'red-green-text')
      .and('have.class', 'red')
      .and('not.have.class', 'green')
      .and('contain.text', 'Negative');
  });

  it('renders neutral text when value is zero', () => {
    cy.mount(
      <RedGreenText value={0}>Zero</RedGreenText>
    );

    cy.get('span')
      .should('have.class', 'red-green-text')
      .and('not.have.class', 'green')
      .and('not.have.class', 'red')
      .and('contain.text', 'Zero');
  });

  it('applies additional className if provided', () => {
    cy.mount(
      <RedGreenText value={100} className="custom-class">
        Custom Class
      </RedGreenText>
    );

    cy.get('span')
      .should('have.class', 'red-green-text')
      .and('have.class', 'ltr') // because className exists
      .and('have.class', 'green') 
      .and('contain.text', 'Custom Class');
  });

  it('sets the title attribute when provided', () => {
    cy.mount(
      <RedGreenText value={100} title="This is a tooltip">
        With Title
      </RedGreenText>
    );

    cy.get('span')
      .should('have.attr', 'title', 'This is a tooltip')
      .and('contain.text', 'With Title');
  });
});
