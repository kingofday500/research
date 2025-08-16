import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/checkbox-list.module.scss';
import { ChangeEvent, memo, useMemo } from 'react';
import { Checkbox } from 'react-kod';

const CheckboxList = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps<
  string[]
>) => {
  const originalOptions = useMemo(() => {
    const opts: { value: string; label: string; }[] = [];
    if (filterInfo.data)
      filterInfo.data.forEach((x: string) => {
        opts.push({
          value: x,
          label: x
        });
      });
    return opts;
  }, [filterInfo]);
  const values = prevValue?.map((x: any) => x.toString()) ?? [];
  const onSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    let newValues = [...values];
    if (values.includes(value)) {
      newValues = newValues.filter((x) => x !== value);
      if (newValues.length) addFilter(filterInfo, newValues);
      else removeFilter(filterInfo);
    } else {
      newValues = [...newValues, value];
      addFilter(filterInfo, newValues);
    }
  };

  return (
    <div
      className={mergeClass(styles.checkboxListFilter, 'filter-control')}
      id={`checkbox-list-${filterInfo.id}`}
      {...rest}
    >
      {originalOptions.map((opt, idx) => (
        <Checkbox
          key={idx}
          onChange={onSelect}
          value={opt.value}
          checked={values.includes(opt.value)}
          disabled={filterInfo.disabled}
          data-testid={`chcekbox-${opt.label}`}
          data-filter-id={filterInfo.id}
          data-column-id={filterInfo.column}
        >
          {opt.label}
        </Checkbox>
      ))}
    </div>
  );
};
export default memo(CheckboxList);
