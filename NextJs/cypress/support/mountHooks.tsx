import { mount } from 'cypress/react';
import React, { ReactNode, useEffect } from 'react';

interface MountHookOptions {
  wrapper?: ({ children }: { children: ReactNode }) => JSX.Element;
}

export function mountHook<T>(
  hookCallback: () => T,
  options?: MountHookOptions
): Cypress.Chainable<T> {
  const { wrapper: Wrapper } = options || {};

  const promise = new Cypress.Promise<T>((resolve) => {
    function HookRunner() {
      const hookResult = hookCallback();
      useEffect(() => {
        resolve(hookResult);
      }, [hookResult]);
      return null;
    }

    const tree = Wrapper ? <Wrapper><HookRunner /></Wrapper> : <HookRunner />;
    mount(tree);
  });

  return cy.wrap(promise);
}
