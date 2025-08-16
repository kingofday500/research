import { mergeClass } from 'helpers/utils/string';
import DateRange from 'modules/Shared/Components/DateRange';
import { TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/date-range.module.scss';

const DateRangeFilter = ({
  modalId,
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
}: TFilterProps) => {
  const values = prevValue?.map((x: string) => (x ? new Date(x) : null)) ?? [
    null,
    null,
  ];
  const onChange = (dates: [Date | null, Date | null]) => {
    if (dates.some((x) => x))
      addFilter(
        column,
        dates.map((x) => (x ? x.toISOString() : ''))
      );
    else removeFilter(column);
  };
  return (
    <div
      className={mergeClass(styles.dateRangeFilter, 'filter-control')}
      id={`date-range-filter-${column.id}`}
      data-testid={`date-range-filter-${column.filterTitle}`}
    >
      <DateRange
        isInModal={true}
        removable={true}
        onChange={onChange}
        values={values}
        disabled={disabled}
        data-testid="filter"
        data-column-id={column.id}
      />
    </div>
  );
};
export default DateRangeFilter;
