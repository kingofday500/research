declare namespace Cypress {
  interface Chainable {
    forceCheck(options?: Partial<Cypress.CheckOptions>): Chainable<Element>;
    forceUnCheck(options?: Partial<Cypress.CheckOptions>): Chainable<Element>;
    forceClick(options?: Partial<Cypress.ClickOptions>): Chainable<Element>;
    forceType(
      text: string,
      options?: Partial<Cypress.TypeOptions>
    ): Chainable<Element>;
    forceSelect(
      value: string,
      options?: Partial<Cypress.SelectOptions>
    ): Chainable<Element>;
    forceClear(options?: Partial<Cypress.ClearOptions>): Chainable<Element>;
    getByTestId: Cypress.Chainable['get'];
    findByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
  }
}

Cypress.Commands.add(
  'forceCheck',
  { prevSubject: 'element' },
  (
    subject: JQuery<HTMLElement>,
    options: Partial<Cypress.CheckOptions> = {}
  ) => {
    cy.wrap(subject).check({ force: true, ...options });
  }
);

Cypress.Commands.add(
  'forceUnCheck',
  { prevSubject: 'element' },
  (
    subject: JQuery<HTMLElement>,
    options: Partial<Cypress.CheckOptions> = {}
  ) => {
    cy.wrap(subject).uncheck({ force: true, ...options });
  }
);

Cypress.Commands.add(
  'forceClick',
  { prevSubject: 'element' },
  (
    subject: JQuery<HTMLElement>,
    options: Partial<Cypress.ClickOptions> = {}
  ) => {
    cy.wrap(subject).click({ force: true, ...options });
  }
);

Cypress.Commands.add(
  'forceType',
  { prevSubject: 'element' },
  (
    subject: JQuery<HTMLElement>,
    text: string,
    options: Partial<Cypress.TypeOptions> = {}
  ) => {
    cy.wrap(subject).type(text, { force: true, ...options });
  }
);

Cypress.Commands.add(
  'forceSelect',
  { prevSubject: 'element' },
  (
    subject: JQuery<HTMLElement>,
    value: string,
    options: Partial<Cypress.SelectOptions> = {}
  ) => {
    cy.wrap(subject).select(value, { force: true, ...options });
  }
);

Cypress.Commands.add(
  'forceClear',
  { prevSubject: 'element' },
  (
    subject: JQuery<HTMLElement>,
    options: Partial<Cypress.ClearOptions> = {}
  ) => {
    cy.wrap(subject).clear({ force: true, ...options });
  }
);

Cypress.Commands.add('getByTestId', (selector: string, ...args) => {
  const parts = selector.split(/(?=[.#\[])/);
  const testId = (parts.shift() || '').trim();
  const rest = parts.join('');

  const formattedSelector = `[data-testid="${testId}"]` + (rest ? ` ${rest}` : '');

  return cy.get(formattedSelector, ...args);
});

Cypress.Commands.add(
  'findByTestId',
  { prevSubject: 'element' },
  (subject, selector: string) => {
    const parts = selector.split(/(?=[.#\[])/);
    const testId = (parts.shift() || '').trim();
    const rest = parts.join('');

    const formattedSelector = `[data-testid="${testId}"]` + (rest ? ` ${rest}` : '');

    return cy.wrap(subject).find(formattedSelector);
  }
);
