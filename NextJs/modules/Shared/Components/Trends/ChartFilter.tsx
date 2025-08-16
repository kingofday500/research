import { substractDate } from 'helpers/utils/date';
import DateRange from 'modules/Shared/Components/DateRange';
import RangeButtons from 'modules/Shared/Components/RangeButtons';
import { ChartRangeType } from 'modules/Shared/Models';
import { TrendFilterProps } from 'modules/Shared/Models/Trends';
import styles from 'public/styles/app/shared/trends.module.scss';
import { Dispatch, SetStateAction, useMemo } from 'react';
import { Col, Row } from 'react-kod';

const ChartFilter = ({
  filter,
  lastDate,
  startDate,
  handleChangeRange,
  setFilter,
  showDatePicker = true,
  ranges = [
    ChartRangeType.OneMonth,
    ChartRangeType.ThreeMonths,
    ChartRangeType.SixMonths,
    ChartRangeType.OneYear,
    ChartRangeType.All,
  ],
}: {
  filter: TrendFilterProps;
  setFilter: Dispatch<SetStateAction<TrendFilterProps>>;
  ranges?: ChartRangeType[];
  startDate: number;
  handleChangeRange: (newRange: ChartRangeType) => void;
  lastDate: number;
  showDatePicker?: boolean;
}) => {

  const rangeItems = useMemo(() => {
    let toDate = lastDate ?? null;
    return ranges.map((x) => {
      switch (x) {
        case ChartRangeType.OneMonth:
          return {
            key: ChartRangeType.OneMonth,
            disabled: false,
            index: 0,
          };
          case ChartRangeType.ThreeMonths:
            let oneMonthDtt = substractDate({
              offset: 3,
              type: 'month',
              startDate: new Date(toDate),
            });
            return {
              key: ChartRangeType.ThreeMonths,
              disabled:
                (new Date(startDate).getTime() ?? 0) > oneMonthDtt.getTime(),
              index: 1,
            };
        case ChartRangeType.SixMonths:
          let oneMonthDt = substractDate({
            offset: 6,
            type: 'month',
            startDate: new Date(toDate),
          });
          return {
            key: ChartRangeType.SixMonths,
            disabled:
              (new Date(startDate).getTime() ?? 0) > oneMonthDt.getTime(),
            index: 2,
          };
        case ChartRangeType.OneYear:
          let sixMonthDt = substractDate({
            offset: 12,
            type: 'month',
            startDate: new Date(toDate),
          });
          return {
            key: ChartRangeType.OneYear,
            disabled:
              (new Date(startDate).getTime() ?? 0) > sixMonthDt.getTime(),
            index: 3,
          };
        default:
          let oneYearDt = substractDate({
            offset: 1,
            type: 'year',
            startDate: new Date(toDate),
          });
          return {
            key: ChartRangeType.All,
            disabled:
              (new Date(startDate).getTime() ?? 0) > oneYearDt.getTime(),
            index: 4,
          };
      }
    });
  }, [lastDate]);

  return (
    <Row gutter={[10, 20]} className={styles.chartFilter}>
      {showDatePicker ? (
        <Col className="xs-24 sm-24 xl-12 only-desktop">
          <DateRange
            min={new Date(startDate)}
            max={new Date(lastDate)}
            values={filter.dates}
            onChange={(newValues) => {
              setFilter({
                range: null,
                dates: newValues,
                updating: true,
                updateCharts: true,
              });
            }}
          />
        </Col>
      ) : null}

      <Col className={'xs-24  sm-24  xl-12'}>
        <RangeButtons
          range={filter.range}
          onClick={handleChangeRange}
          ranges={rangeItems}
        />
      </Col>
    </Row>
  );
};
export default ChartFilter;
