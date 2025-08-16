import React from 'react';
import IndexImpact from 'modules/MarketOverview/Components/Stock/InstantMarketSection/IndexImpact';
import { ctxStocks } from 'modules/MarketOverview/Context';
import { mountComponent } from '../../support/mountComponent';
import { TOverViewStockResult } from 'modules/MarketOverview/models';

// Mocked data for context
const mockContextValue: TOverViewStockResult = {
  isPreOpening: false,
  totalTradeValue: 1000000,
  bourseIndexAffects: [
    {
      icon: '',
      symbol: 'فارس',
      instrumentIsin: 'IRABC1234567',
      name: 'فارس',
      nationalCode: null,
      lastPriceChangePercent: 1.2,
      lastPrice: 1200,
      affect: 123,
      marketPositionColor: 'green',
    },
    {
      icon: '',
      symbol: 'فولاد',
      instrumentIsin: 'IRDEF1234567',
      name: 'فولاد',
      nationalCode: null,
      lastPriceChangePercent: -0.5,
      lastPrice: 980,
      affect: 45,
      marketPositionColor: 'red',
    },
  ],
  faraBourseIndexAffects: [
    {
      icon: '',
      symbol: 'سامان',
      instrumentIsin: 'IRXYZ1234567',
      name: 'سامان',
      nationalCode: null,
      lastPriceChangePercent: -1.1,
      lastPrice: 875,
      affect: -30,
      marketPositionColor: 'gray',
    },
  ],
  instrumentCashFlow: [],
  fundCashFlow: [],
  normalMarketCashFlow: [],
  bourseIndexCandle: [],
  return: [],
  topTradesCapital: [],
  topTradesQuantity: [],
  topTradesSuspicious: [],
  stockHolders: [],
  bourseIndex: {
    today: [],
    tradeValue: 879047180034848,
  },
  faraBourseIndex: {
    today: [],
    tradeValue: 879047180034848,
  },
  hamVaznIndex: {
    today: [],
    tradeValue: 879047180034848,
  },
};

describe('IndexImpact Component', () => {
  it('renders with title and More link', () => {
    mountComponent(
      <ctxStocks.Provider value={mockContextValue}>
        <IndexImpact />
      </ctxStocks.Provider>
    );

    // Check title exists
    cy.contains('تاثیر در شاخص').should('exist');

    // Check More link exists
    cy.get('a')
      .should('have.attr', 'href')
      .and('include', 'effectOnIndex')
      .and('include', 'sort=desc');

    // Check bourse data rendered
    cy.contains('فارس').should('exist');
    cy.contains('فولاد').should('exist');

    // Simulate switching to farabourse tab
    cy.contains('فرابورس', { matchCase: false }).click();

    // Should now show faraBourse data
    cy.contains('سامان').should('exist');

    // Verify URL updates (optional, based on how the More link updates)
    cy.get('a').should('have.attr', 'href').and('include', 'sort=asc');
  });
});
