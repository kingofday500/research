// cypress/e2e/useCalculateProfitSharingAverages.cy.ts
import useCalculateProfitSharingAverages from 'modules/Fund/Compare/Hooks/useCalculateProfitSharingAverages';
import * as React from 'react';
import { mountHook } from '../../../../support/mountHooks';

// Sample data with adjusted dates to match partialRangeFilter
const sampleData: any = {
  '14010078924': {
    data: [
      {
        date: new Date('2024-04-01').getTime(),
        value: 100,
        effectPercent: 10,
        yearlyPercent: 9,
      },
      {
        date: new Date('2024-05-01').getTime(),
        value: 200,
        effectPercent: 20,
        yearlyPercent: 18,
      },
      {
        date: new Date('2024-12-01').getTime(),
        value: 300,
        effectPercent: 30,
        yearlyPercent: 27,
      }, // Changed to fit partialRangeFilter
    ],
    activityStartDate: '2024-01-01',
  },
  '14004856587': {
    data: [
      {
        date: new Date('2024-04-15').getTime(),
        value: 150,
        effectPercent: 15,
        yearlyPercent: 13,
      },
      {
        date: new Date('2024-06-01').getTime(),
        value: 250,
        effectPercent: 25,
        yearlyPercent: 22,
      },
    ],
    activityStartDate: '2024-02-01',
  },
};

// Common filters
const fullRangeFilter = {
  dates: [new Date('2024-03-05'), new Date('2025-03-05')] as [Date, Date],
};
const partialRangeFilter = {
  dates: [new Date('2024-05-01'), new Date('2024-12-31')] as [Date, Date],
};
const noMatchFilter = {
  dates: [new Date('2023-01-01'), new Date('2023-12-31')] as [Date, Date],
};
const noFilter = { dates: [null, null] as [Date | null, Date | null] };

describe('useCalculateProfitSharingAverages - Average Calculation', () => {
  beforeEach(() => {
    cy.stub(React, 'useMemo').callsFake((fn) => fn());
  });

  // Tests whether the hook returns an empty array when no data is provided
  it('returns an empty array when data is null', () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(null, 'effective', fullRangeFilter)
    ).then((result) => {
      expect(result).to.deep.equal([]);
    });
  });

  // Tests if the average is calculated correctly for 'effective' type using all data in the full range
  it("calculates averages correctly for type 'effective'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(
        sampleData,
        'effective',
        fullRangeFilter
      )
    ).then((result) => {
      expect(result[0].average).to.equal(Math.floor((10 + 20 + 30) / 3)); // 20
      expect(result[1].average).to.equal(Math.floor((15 + 25) / 2)); // 20
    });
  });

  // Tests if the average is calculated correctly for 'yearly' type using all data in the full range
  it("calculates averages correctly for type 'yearly'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(sampleData, 'yearly', fullRangeFilter)
    ).then((result) => {
      expect(result[0].average).to.equal(Math.floor((9 + 18 + 27) / 3)); // 18
      expect(result[1].average).to.equal(Math.floor((13 + 22) / 2)); // 17
    });
  });

  // Tests if the average is calculated correctly for 'profitSharing' type using all data in the full range
  it("calculates averages correctly for type 'profitSharing'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(
        sampleData,
        'profitSharing',
        fullRangeFilter
      )
    ).then((result) => {
      expect(result[0].average).to.equal(Math.floor((100 + 200 + 300) / 3)); // 200
      expect(result[1].average).to.equal(Math.floor((150 + 250) / 2)); // 200
    });
  });

  // Tests if the hook correctly filters data based on a partial date range and calculates the average for 'effective'
  it("filters data correctly based on date range for 'effective'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(
        sampleData,
        'effective',
        partialRangeFilter
      )
    ).then((result) => {
      expect(result[0].average).to.equal(Math.floor((20 + 30) / 2)); // 25 (2024-05-01 and 2024-12-01)
      expect(result[1].average).to.equal(Math.floor(25 / 1)); // 25 (2024-06-01)
    });
  });

  // Tests if the hook returns 0 average when no data falls within the filter range for 'yearly'
  it("returns 0 average when no data matches the filter for 'yearly'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(sampleData, 'yearly', noMatchFilter)
    ).then((result) => {
      expect(result[0].average).to.equal(0);
      expect(result[1].average).to.equal(0);
    });
  });

  // Tests if the hook uses all data and calculates the average correctly when no filter is applied for 'profitSharing'
  it("uses all data when filter dates are null for 'profitSharing'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(sampleData, 'profitSharing', noFilter)
    ).then((result) => {
      expect(result[0].average).to.equal(Math.floor((100 + 200 + 300) / 3)); // 200
      expect(result[1].average).to.equal(Math.floor((150 + 250) / 2)); // 200
    });
  });

  // Additional test to verify which items are included in the full range filter for 'effective'
  it("verifies items included in full range filter for 'effective'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(
        sampleData,
        'effective',
        fullRangeFilter
      )
    ).then((result) => {
      // All items (10, 20, 30) should be included
      expect(result[0].average).to.equal(Math.floor((10 + 20 + 30) / 3)); // 20
      // All items (15, 25) should be included
      expect(result[1].average).to.equal(Math.floor((15 + 25) / 2)); // 20
    });
  });

  // Additional test to verify which items are included in partial range filter for 'effective'
  it("verifies items included in partial range filter for 'effective'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(
        sampleData,
        'effective',
        partialRangeFilter
      )
    ).then((result) => {
      // Only 2024-05-01 (20) and 2024-12-01 (30) should be included
      expect(result[0].average).to.equal(Math.floor((20 + 30) / 2)); // 25
      // Only 2024-06-01 (25) should be included
      expect(result[1].average).to.equal(Math.floor(25 / 1)); // 25
    });
  });

  // Additional test to verify no items are included in no-match filter for 'yearly'
  it("verifies no items included in no-match filter for 'yearly'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(sampleData, 'yearly', noMatchFilter)
    ).then((result) => {
      // No items should be included, so average is 0
      expect(result[0].average).to.equal(0);
      expect(result[1].average).to.equal(0);
    });
  });

  // Additional test to verify all items are included when no filter is applied for 'profitSharing'
  it("verifies all items included when no filter is applied for 'profitSharing'", () => {
    return mountHook(() =>
      useCalculateProfitSharingAverages(sampleData, 'profitSharing', noFilter)
    ).then((result) => {
      // All items (100, 200, 300) should be included
      expect(result[0].average).to.equal(Math.floor((100 + 200 + 300) / 3)); // 200
      // All items (150, 250) should be included
      expect(result[1].average).to.equal(Math.floor((150 + 250) / 2)); // 200
    });
  });
});
