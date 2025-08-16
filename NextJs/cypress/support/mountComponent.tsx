import { mount } from 'cypress/react';
import { MemoryRouterProviderProps } from 'next-router-mock/dist/MemoryRouterProvider/MemoryRouterProvider';
import { MemoryRouterProvider } from 'next-router-mock/MemoryRouterProvider/next-13.5';
import React, { Context, ProviderProps } from 'react';

interface MountWithRouterOptions {
  routerProps?: MemoryRouterProviderProps;
  contextProvider?: {
    Provider: React.ComponentType<ProviderProps<any>>;
    value: any;
  };
}

export function mountComponent(
  component: React.ReactNode,
  options: MountWithRouterOptions = {}
) {
  const { routerProps = { initialEntries: ['/'] }, contextProvider } = options;

  let wrapped = component;

  if (contextProvider) {
    const { Provider, value } = contextProvider;
    wrapped = <Provider value={value}>{wrapped}</Provider>;
  }

  wrapped = <MemoryRouterProvider {...routerProps}>{wrapped}</MemoryRouterProvider>;

  return mount(wrapped);
}