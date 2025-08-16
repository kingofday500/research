import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/string.module.scss';
import { ChangeEvent, memo } from 'react';
import { Input } from 'react-kod';

const StringFilter = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps) => {
  const value = prevValue ?? '';
  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value.length) addFilter(filterInfo, JSON.stringify(value));
    else removeFilter(filterInfo);
  };
  return (
    <div
      className={mergeClass(
        styles.stringFilter,
        'filter-control',
        'range-w-120'
      )}
      id={`string-${filterInfo.id}`}
      {...rest}
    >
      <Input
        suffix={filterInfo.suffix}
        value={value}
        onChange={onInputChange}
        autoComplete="off"
        disabled={filterInfo.disabled}
        data-testid="filter"
        data-filter-id={filterInfo.id}
        data-column-id={filterInfo.column}
      />
    </div>
  );
};
export default memo(StringFilter);
