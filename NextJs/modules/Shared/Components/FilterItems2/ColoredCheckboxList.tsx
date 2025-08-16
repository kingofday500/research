import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/checkbox-list.module.scss';
import { ChangeEvent, memo, useMemo } from 'react';
import { Checkbox } from 'react-kod';

const ColoredCheckboxList = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps<
  {
    Key: string;
    Value: string;
    Color?: boolean;
  }[]
>) => {
  const originalOptions = useMemo(() => {
    const opts: { value: string; label: string; color: string }[] = [];
    if (filterInfo.data)
      filterInfo.data.forEach((x: any) => {
        opts.push({
          value: x.Key.toString(),
          label: x.Value,
          color: x.Color ?? '#666',
        });
      });
    return opts;
  }, []);
  const values = prevValue?.map((x: any) => x.toString()) ?? [];
  //const [values, setValues] = useState<string[]>([]);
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
          data-testid="filter"
          data-filter-id={filterInfo.id}
          data-column-id={filterInfo.column}
        >
          <span style={{ color: opt.color }}>{opt.label}</span>
        </Checkbox>
      ))}
    </div>
  );
};
export default memo(ColoredCheckboxList);
