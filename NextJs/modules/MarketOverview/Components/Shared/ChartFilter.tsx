import { substractDate } from 'helpers/utils/date';
import DateRange from 'modules/Shared/Components/DateRange';
import RangeButtons from 'modules/Shared/Components/RangeButtons';
import { ChartFilterProps, ChartRangeType } from 'modules/Shared/Models';
import styles from 'public/styles/app/market-overview/chart-filter-modal.module.scss';
import { Dispatch, SetStateAction, useMemo } from 'react';
import { Col, Row, Spinner } from 'react-kod';
import { mergeClass } from 'helpers/utils/string';

const ChartFilter = ({
  min,
  max,
  loading = false,
  filter,
  setFilter,
  startDate,
  lastDate,
  disabledDatePicker = false,
  ranges = [
    ChartRangeType.OneMonth,
    ChartRangeType.SixMonths,
    ChartRangeType.OneYear,
    ChartRangeType.All,
  ],
}: {
  loading?: boolean;
  ranges?: ChartRangeType[];
  min: Date | null;
  max: Date | null;
  startDate: Date | null;
  lastDate: Date | null;
  filter: ChartFilterProps;
  disabledDatePicker?: boolean;
  setFilter: Dispatch<SetStateAction<ChartFilterProps>>;
}) => {
  const newRanges = useMemo(() => {
    return ranges.map((x) => {
      switch (x) {
        case ChartRangeType.OneMonth:
          return {
            key: ChartRangeType.OneMonth,
            disabled: false,
            index: 0,
          };
        case ChartRangeType.ThreeMonths:
          let threeMonthDt = substractDate({
            offset: 1,
            type: 'month',
            startDate: lastDate,
          });
          return {
            key: ChartRangeType.ThreeMonths,
            disabled: (startDate?.getTime() ?? 0) > threeMonthDt.getTime(),
            index: 1,
          };
        case ChartRangeType.SixMonths:
          let oneMonthDt = substractDate({
            offset: 1,
            type: 'month',
            startDate: lastDate,
          });
          return {
            key: ChartRangeType.SixMonths,
            disabled: (startDate?.getTime() ?? 0) > oneMonthDt.getTime(),
            index: 2,
          };
        case ChartRangeType.OneYear:
          let sixMonthDt = substractDate({
            offset: 6,
            type: 'month',
            startDate: lastDate,
          });
          return {
            key: ChartRangeType.OneYear,
            disabled: (startDate?.getTime() ?? 0) > sixMonthDt.getTime(),
            index: 3,
          };
        default:
          return {
            key: ChartRangeType.All,
            disabled: false,
            index: 4,
          };
      }
    });
  }, [startDate, lastDate]);

  const handleChangeRange = (newRange: ChartRangeType) => {
    switch (newRange) {
      case ChartRangeType.OneMonth:
        let oneMonthBefore = substractDate({
          offset: 1,
          type: 'month',
          startDate: lastDate,
        });
        setFilter({
          dates: [
            startDate && oneMonthBefore.getTime() < startDate.getTime()
              ? startDate
              : oneMonthBefore,
            lastDate,
          ],
          range: newRange,
        });
        break;
      case ChartRangeType.ThreeMonths:
        let threeMonthBefore = substractDate({
          offset: 3,
          type: 'month',
          startDate: lastDate,
        });
        setFilter({
          dates: [
            startDate && threeMonthBefore.getTime() < startDate.getTime()
              ? startDate
              : threeMonthBefore,
            lastDate,
          ],
          range: newRange,
        });
        break;
      case ChartRangeType.SixMonths:
        let sixMonthBefore = substractDate({
          offset: 6,
          type: 'month',
          startDate: lastDate,
        });
        setFilter({
          dates: [
            startDate && sixMonthBefore.getTime() < startDate.getTime()
              ? startDate
              : sixMonthBefore,
            lastDate,
          ],
          range: newRange,
        });
        break;
      case ChartRangeType.OneYear:
        let oneYearBefore = substractDate({
          offset: 1,
          type: 'year',
          startDate: lastDate,
        });
        setFilter({
          dates: [
            startDate && oneYearBefore.getTime() < startDate.getTime()
              ? startDate
              : oneYearBefore,
            lastDate,
          ],
          range: newRange,
        });
        break;
      case ChartRangeType.All:
        setFilter({
          dates: [startDate, lastDate],
          range: newRange,
        });
        break;
      default:
        setFilter({
          dates: [min, max],
          range: newRange,
        });
        break;
    }
  };

  return (
    <Row
      gutter={[10, 20]}
      className={
        disabledDatePicker ? styles.chartFilterGlobalPrice : styles.chartFilter
      }
    >
      {!disabledDatePicker && (
        <Col className={mergeClass('xs-24 sm-12', styles.dateRangeFilter)}>
          <DateRange
            min={min}
            max={max}
            values={filter.dates}
            onChange={(newValues) =>
              setFilter((s) => ({
                range: null,
                dates: newValues,
              }))
            }
          />
          {loading && <Spinner />}
        </Col>
      )}
      <Col className={mergeClass('xs-24 sm-12', styles.rangeButtonFilter)}>
        <RangeButtons
          range={filter.range}
          onClick={handleChangeRange}
          ranges={newRanges}
        />
      </Col>
    </Row>
  );
};
export default ChartFilter;
