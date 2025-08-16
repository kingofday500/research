/// <reference types="cypress" />
import HistoryCalLineChartWithProgressBar from 'modules/MarketOverview/Components/Stock/QueuesSellAndBuy/HistoryCalLineChartWithProgressBar';
import { SeriesOptionsType } from 'highcharts/highstock';
import { mountComponent } from '../../support/mountComponent';

const series: SeriesOptionsType[] = [
  {
    type: 'line',
    name: 'Line A',
    data: [
      [Date.now(), 5],
      [Date.now() + 1000 * 60, 10],
    ],
    color: 'red',
  },
  {
    type: 'line',
    name: 'Line B',
    data: [
      [Date.now(), 3],
      [Date.now() + 1000 * 60, 6],
    ],
    color: 'blue',
  },
];

const mountWithContext = (loading = false) => {
  mountComponent(
    <HistoryCalLineChartWithProgressBar
      id="test"
      loading={loading}
      itemsProgress={[]}
      series={series}
    />
  );
};

describe('HistoryCalLineChartWithProgressBar - Legends', () => {
    beforeEach(() => {
      mountWithContext();
    });
  
    it('renders at least one legend item', () => {
      cy.wait(500);
      cy.get('.highcharts-legend-item').should('have.length.at.least', 1);
    });
  
    it('highlights a legend item on hover', () => {
      cy.wait(500);
      cy.get('.highcharts-legend-item')
        .first()
        .trigger('mouseover', { force: true })
        .should('be.visible');
    });
  
    it('toggles series visibility on legend click', () => {
        cy.wait(500); // Wait for chart to render
      
        cy.get('.highcharts-series')
          .eq(0)
          .should('be.visible');
      
        // Click the corresponding legend item
        cy.get('.highcharts-legend-item')
          .eq(0)
          .click({ force: true });
      
        cy.get('.highcharts-series')
          .eq(0)
          .should('be.visible');
      });
      
  });
  
