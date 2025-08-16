// cypress/component/ProgressBar.cy.tsx
import CombinedProgressesWithLabels from 'modules/Shared/Components/CombinedProgressesWithLabels';
import { IProgressItemWithLabel } from 'modules/Shared/Components/CombinedProgressesWithLabels';
import { mountComponent } from '../support/mountComponent';

describe('ProgressBar Component', () => {
  const items: IProgressItemWithLabel[] = [
    { percent: 40, text: '40%', color: '#ff0000' },
    { percent: 30, text: '30%', color: '#00ff00' },
    { percent: 30, text: '30%', color: '#0000ff' },
  ];

  const mountWithContext = () => {
    mountComponent(<CombinedProgressesWithLabels items={items} />);
  };

  it('renders progress items correctly', () => {
    mountWithContext();
    cy.get('[data-testid="progress-bar"]').should('exist');
    cy.get('[data-testid="progress-item"]').should('have.length', items.length);

    cy.get('[data-testid="progress-item"]').each(($el, index) => {
      const i = index as number;
      expect($el.text()).to.contain(items[i].text);
      expect($el.css('color')).to.eq(convertToRGB(items[i].color));
    });
  });

  it('renders correct bar widths (by pixel ratio)', () => {
    mountWithContext();

    cy.get('[data-testid="progress-bar"] ul')
      .eq(1)
      .then(($ul) => {
        const containerWidth = $ul.width() ?? 0;

        cy.wrap($ul)
          .children()
          .each(($el, index) => {
            const i = index as number;
            const expectedWidthPx = (items[i].percent / 100) * containerWidth;
            const actualWidthPx = parseFloat($el.css('width'));

            expect(Math.round(actualWidthPx)).to.be.closeTo(
              Math.round(expectedWidthPx),
              2
            );
          });
      });
  });
});

// Utility: Hex to RGB
function convertToRGB(hex: string) {
  const bigint = parseInt(hex.replace('#', ''), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgb(${r}, ${g}, ${b})`;
}
