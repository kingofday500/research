import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/checkbox-list.module.scss';
import { ChangeEvent, memo, useMemo } from 'react';
import { Checkbox } from 'react-kod';

const CheckboxList = ({
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
  ...rest
}: TFilterProps) => {
  const originalOptions = useMemo(() => {
    const opts: { value: string; label: string; disabled?: boolean }[] = [];
    if (column.data)
      column.data.forEach((x: any) => {
        opts.push({
          value: x.Key.toString(),
          label: x.Value.toString(),
          disabled: x.Disabled ?? false,
        });
      });
    return opts;
  }, [column]);
  const values = prevValue?.map((x: any) => x.toString()) ?? [];
  //const [values, setValues] = useState<string[]>([]);
  const onSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    let newValues = [...values];
    if (values.includes(value)) {
      newValues = newValues.filter((x) => x !== value);
      if (newValues.length) addFilter(column, newValues);
      else removeFilter(column);
    } else {
      newValues = [...newValues, value];
      addFilter(column, newValues);
    }
  };

  return (
    <div
      className={mergeClass(styles.checkboxListFilter, 'filter-control')}
      id={`checkbox-list-${column.id}`}
      {...rest}
    >
      {originalOptions.map((opt, idx) => (
        <Checkbox
          key={idx}
          onChange={onSelect}
          value={opt.value}
          checked={values.includes(opt.value)}
          disabled={opt.disabled || disabled}
          data-testid={`chcekbox-${opt.label}`}
          data-column-id={column.id}
        >
          {opt.label}
        </Checkbox>
      ))}
    </div>
  );
};
export default memo(CheckboxList);
