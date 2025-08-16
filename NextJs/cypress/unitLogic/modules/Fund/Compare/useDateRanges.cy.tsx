import { substractDate } from 'helpers/utils/date';
import FiltersContext from 'modules/Fund/Compare/Context/FiltersContext';
import useDateRanges from 'modules/Fund/Compare/Hooks/useDateRanges';
import { DateState } from 'modules/Fund/Compare/Models/ActivityStartFund';
import { ChartRangeType } from 'modules/Shared/Models';
import React from 'react';
import { mountHook } from '../../../../support/mountHooks';
import {
  isSameDay,
  normalizeToMidnight,
  subtractDateForTest,
} from '../../../../utils/date';
type TItem = { key: ChartRangeType; disabled: boolean; index: number };
describe('useDateRanges Hook - SixMonths Range', () => {
  const today = new Date('2025-04-06');

  const createDateState = (startDate: Date | null): DateState => ({
    date: [startDate, today],
    dateRange: [new Date('2024-01-01'), today],
  });

  let mockSetFilter: any;

  const mountWithContext = (dateState: DateState) => {
    return mountHook(() => useDateRanges(dateState), {
      wrapper: ({ children }) => (
        <FiltersContext.Provider
          value={{
            filter: { dates: [null, null], range: null },
            setFilter: mockSetFilter,
          }}
        >
          {children}
        </FiltersContext.Provider>
      ),
    });
  };

  beforeEach(() => {
    mockSetFilter = cy.stub().as('setFilterStub');
    cy.stub(React, 'useContext').returns({
      setFilter: mockSetFilter,
      filter: { dates: [null, null], range: null },
    });
    cy.stub(React, 'useMemo').callsFake((fn) => fn());
  });

  it('should correctly set six months date range when handleChangeRange is called', () => {
    const dateState = createDateState(null);
    const expectedStart = subtractDateForTest({
      offset: 6,
      type: 'month',
      startDate: today,
    });

    mountWithContext(dateState).then(({ handleChangeRange }) => {
      handleChangeRange(ChartRangeType.SixMonths);
      cy.get('@setFilterStub').then((stub) => {
        const [startDate, endDate] = stub.getCall(0).args[0].dates;

        expect(isSameDay(startDate, expectedStart)).to.be.true;
        expect(isSameDay(endDate, today)).to.be.true;
      });
    });
  });

  it('should disable six months range when start date is within six months', () => {
    const fiveMonthsAgo = subtractDateForTest({
      offset: 6,
      type: 'month',
      startDate: today,
    });
    const dateState = createDateState(fiveMonthsAgo);

    mountWithContext(dateState).then(({ newRanges }) => {
      const sixMonthsRange = newRanges.find(
        (r: TItem) => r.key === ChartRangeType.SixMonths
      );
      expect(sixMonthsRange.disabled).to.be.true;
    });
  });

  it('should enable six months range when start date is more than six months ago', () => {
    const sevenMonthsAgo = subtractDateForTest({
      offset: 7,
      type: 'month',
      startDate: today,
    });
    const dateState = createDateState(sevenMonthsAgo);

    mountWithContext(dateState).then(({ newRanges }) => {
      const sixMonthsRange = newRanges.find(
        (r: TItem) => r.key === ChartRangeType.SixMonths
      );
      expect(sixMonthsRange.disabled).to.be.false;
    });
  });

  it('should calculate correct six months date range', () => {
    const dateState = createDateState(null);
    const expectedStart = subtractDateForTest({
      offset: 6,
      type: 'month',
      startDate: today,
    });

    mountWithContext(dateState).then(({ handleChangeRange }) => {
      handleChangeRange(ChartRangeType.SixMonths);
      cy.get('@setFilterStub').then((stub) => {
        const [startDate, endDate] = stub.getCall(0).args[0].dates;
        expect(isSameDay(startDate, expectedStart)).to.be.true;
        expect(isSameDay(endDate, today)).to.be.true;
      });
    });
  });

  it('should enable six months range when start date is exactly 6 months ago', () => {
    const sixMonthsAgo = normalizeToMidnight(
      subtractDateForTest({
        offset: 6,
        type: 'month',
        startDate: today,
      })
    );

    const dateState = createDateState(sixMonthsAgo);

    mountWithContext(dateState).then(({ newRanges }) => {
      const sixMonthsRange = newRanges.find(
        (r: TItem) => r.key === ChartRangeType.SixMonths
      );
      expect(sixMonthsRange).to.not.be.undefined;
      expect(sixMonthsRange!.disabled).to.be.false;
    });
  });

  it('should apply full dateRange for "All" range', () => {
    const dateState = createDateState(new Date('2024-06-01'));

    mountWithContext(dateState).then(({ handleChangeRange }) => {
      handleChangeRange(ChartRangeType.All);
      cy.get('@setFilterStub').should('have.been.calledOnceWith', {
        dates: [new Date('2024-01-01'), today],
        range: ChartRangeType.All,
      });
    });
  });

  it('should disable "All" range when startDate is after full date range start', () => {
    const startDate = new Date('2024-02-01');
    const dateState = createDateState(startDate);

    mountWithContext(dateState).then(({ newRanges }) => {
      const allRange = newRanges.find(
        (r: TItem) => r.key === ChartRangeType.All
      );
      expect(allRange).to.not.be.undefined;
      expect(allRange!.disabled).to.be.true;
    });
  });

  [
    { range: ChartRangeType.OneMonth, expectedOffset: 1, type: 'month' },
    { range: ChartRangeType.ThreeMonths, expectedOffset: 3, type: 'month' },
    { range: ChartRangeType.OneYear, expectedOffset: 1, type: 'year' },
  ].forEach(({ range, expectedOffset, type }) => {
    it(`should correctly set ${range} date range`, () => {
      const dateState = createDateState(null);
      const expectedStart = substractDate({
        offset: expectedOffset,
        type: type as 'month' | 'year',
        startDate: today,
      });

      mountWithContext(dateState).then(({ handleChangeRange }) => {
        handleChangeRange(range);
        cy.get('@setFilterStub').then((stub) => {
          const [startDate, endDate] = stub.getCall(0).args[0].dates;
          expect(startDate.getTime()).to.equal(expectedStart.getTime());
          expect(endDate.getTime()).to.equal(today.getTime());
        });
      });
    });
  });
});
