import useNegativePositiveSymbol from 'modules/MarketOverview/Hooks/useNegativePositiveSymbol';
import { mountHook } from '../../../support/mountHooks';
import { apiMaskAddresses } from 'config/api/addresses';

describe('useNegativePositiveSymbol Hook', () => {
  beforeEach(() => {
    // Mock IntersectionObserver to always return intersecting
    cy.stub(require('modules/Shared/Hooks/useIntersectionObserver'), 'default').returns({
      ref: null,
      isIntersecting: true,
    });

    // Mock API response
    cy.stub(require('modules/Shared/Hooks/useApi'), 'default').callsFake(({ mapper }) => {
      const fakeData = {
        legend: [
          { title: 'کمتر از 4%', color: '#30CC5A', from: 0, to: 4 },
          { title: '-1 تا -4%', color: '#35764E', from: -4, to: -1 },
          { title: '-1 تا 1%', color: '#787B86', from: -1, to: 1 },
          { title: '1 تا 4%', color: '#8B444E', from: 1, to: 4 },
          { title: 'بیشتر از 4%', color: '#F63538', from: 4, to: 100 },
        ],
        data: [
          ['10:30:00 AM', 1, 2, 3, 4, 5],
          ['11:30:00 AM', 2, 3, 4, 5, 6],
        ],
      };

      return [ { get: cy.stub() }, false, mapper(fakeData) ];
    });
  });

  it('should return correctly mapped series data and last item info', () => {
    mountHook(() => useNegativePositiveSymbol(apiMaskAddresses.marketOptionSymbolPositiveNegativeCounts)).then((result) => {
      expect(result.data.series).to.have.length(5);
      expect(result.data.lastItem).to.deep.equal([2, 3, 4, 5, 6]);
      expect(result.data.lastItemSum).to.equal(20);
      expect(result.loading).to.be.false;
    });
  });
});
