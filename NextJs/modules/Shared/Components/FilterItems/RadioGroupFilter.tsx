import { TFilterProps } from 'modules/Shared/Models/Screener';
import { ChangeEvent, memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Radio, RadioGroup } from 'react-kod';

const RadioGroupFilter = ({
  column,
  addFilter,
  prevValue,
  removeFilter,
  disabled,
}: TFilterProps) => {
  const value = prevValue?.toString() ?? '';
  const { t } = useTranslation();
  const originalOptions = useMemo(() => {
    const opts: { value: string; label: string }[] = [
      {
        value: '',
        label: t('all'),
      },
    ];
    if (column.data)
      column.data.forEach((x: any) => {
        opts.push({
          value: x.Key === null ? '' : x.Key.toString(),
          label: x.Value === null ? '' : x.Value.toString(),
        });
      });
    return opts;
  }, []);
  const onSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value !== '') addFilter(column, value);
    else removeFilter(column);
  };
  return (
    <RadioGroup
      className="filter-control radio-list-filter"
      id={`radio-list-${column.id}`}
      value={value}
      onChange={onSelect}
      name={`radio-list-${column.id}`}
      disabled={disabled}
      data-testid="filter"
      data-column-id={column.id}
    >
      {originalOptions.map((opt, idx) => (
        <Radio
          key={idx}
          onChange={onSelect}
          value={opt.value}
          disabled={disabled}
          name={`radio-list-${column.id}`}
        >
          {opt.label}
        </Radio>
      ))}
    </RadioGroup>
  );
};
export default memo(RadioGroupFilter);
