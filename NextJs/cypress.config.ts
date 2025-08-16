import { defineConfig } from 'cypress';

export default defineConfig({
  projectId: 'td4r51',
  // projectId: 'td4r51',
  retries:0,
  viewportWidth: 1920,
  viewportHeight: 1200,
  watchForFileChanges: true,
  fileServerFolder: '.',
  // blockHosts: [""],
  // base
  // integrationFolder: "cypress/integration",
  // pluginsFile: "cypress/plugins/index.ts",

  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },

    specPattern: [
      "cypress/component/**/*.cy.{ts,tsx}",
      "cypress/unitLogic/**/*.cy.{ts,tsx}",
      // specPattern: 'src/**/*.cy.{js,jsx,ts,tsx}'

    ],
  },
  scrollBehavior: 'nearest',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      config.env.baseUrl = 'http://localhost:3000';
      config.env.fundScreener = '/fund/screener';
      config.env.fundCompare = '/fund/compare';
      config.env.marketInfo = '/market-info';
      config.env.stockScreener = '/stock/screener';
      config.env.optionMarketMap = '/option/market-map'

      return config;
    },
    reporter: 'junit',
    reporterOptions: {
      mochaFile: 'cypress/results/test-output-[hash].xml',
      mergeTests: true,
      toConsole: true,
    },
    specPattern: [
      'cypress/integration/**/*.cy.ts',

    ],

  },
  env: {
    // fundScreener: "/fund/screener",
  },
});
