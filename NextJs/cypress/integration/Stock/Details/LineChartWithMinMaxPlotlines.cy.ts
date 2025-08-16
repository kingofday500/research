/// <reference types="cypress" />

describe('LineChartWithMinMaxPlotlines', () => {
    beforeEach(() => {
        cy.visit(`${Cypress.env('baseUrl')}/stock/iro1fold0001`);
        cy.wait(1000);  
    });
    it('should render the chart container', () => {
        cy.get('#cash-flow-chart-container').should('be.visible');
      });
    
      it('should render the GrayBox with label and value', () => {
       
        cy.get('.cash-flow-chart-fund').should('be.visible');
        
     
     
        cy.get('.cash-flow-chart-fund')
        cy.get('[data-testid="red-green-text-span"]')
       
          .should('contain.text', 'خالص جریان');
    
        cy.get('.cash-flow-chart-fund')
        cy.get('[data-testid="red-green-text-span"]') 
        .should('be.visible') 
      });
    
    //   it('should show tooltip on hover over chart points', () => {
    //     // Hover over a point in the chart to trigger the tooltip
    //     cy.get('#cash-flow-chart')
    //       .trigger('mouseover')
    //       .then(() => {
    //         // Check if the tooltip is displayed (replace with specific checks for your tooltip)
    //         cy.get('.highcharts-tooltip').should('be.visible');
    //       });
    //   });
    });