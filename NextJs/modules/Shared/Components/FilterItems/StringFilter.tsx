import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/string.module.scss';
import { ChangeEvent, memo } from 'react';
import { Input } from 'react-kod';

const StringFilter = ({
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
}: TFilterProps) => {
  const value = prevValue ?? '';
  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    //setValue(value);
    if (value.length) addFilter(column, JSON.stringify(value));
    else removeFilter(column);
  };
  return (
    <div
      className={mergeClass(
        styles.stringFilter,
        'filter-control',
        'range-w-120'
      )}
      id={`string-${column.id}`}
    >
      <Input
        suffix={column.suffix}
        value={value}
        onChange={onInputChange}
        autoComplete="off"
        disabled={disabled}
        data-testid="filter"
        data-column-id={column.id}
      />
    </div>
  );
};
export default memo(StringFilter);
