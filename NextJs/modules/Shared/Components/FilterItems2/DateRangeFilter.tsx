import { mergeClass } from 'helpers/utils/string';
import DateRange from 'modules/Shared/Components/DateRange';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/date-range.module.scss';

const DateRangeFilter = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps) => {
  const values = prevValue?.map((x: string) => (x ? new Date(x) : null)) ?? [
    null,
    null,
  ];
  const onChange = (dates: [Date | null, Date | null]) => {
    if (dates.some((x) => x))
      addFilter(
        filterInfo,
        dates.map((x) => (x ? x.toISOString() : ''))
      );
    else removeFilter(filterInfo);
  };
  return (
    <div
      className={mergeClass(
        styles.dateRangeFilter,
        className,
        'filter-control'
      )}
      id={`date-range-filter-${filterInfo.id}`}
      data-testid={`date-range-filter-${filterInfo.id}`}
      {...rest}
    >
      <DateRange
        isInModal={true}
        removable={true}
        onChange={onChange}
        values={values}
        disabled={filterInfo.disabled}
        data-testid="filter"
        data-filter-id={filterInfo.id}
        data-column-id={filterInfo.column}
      />
    </div>
  );
};
export default DateRangeFilter;
