import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import { ChangeEvent, memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Radio, RadioGroup } from 'react-kod';

const RadioGroupFilter = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  className,
}: TFilterProps<
  string[]
>) => {
  const value = prevValue?.toString() ?? '';
  const { t } = useTranslation();
  const originalOptions = useMemo(() => {
    const opts: { value: string; label: string }[] = [
      {
        value: '',
        label: t('all'),
      },
    ];
    if (filterInfo.data)
      filterInfo.data.forEach((x: any) => {
        opts.push({
          value: x === null ? '' : x.Key.toString(),
          label: x === null ? '' : x.Value.toString(),
        });
      });
    return opts;
  }, []);
  const onSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value !== '') addFilter(filterInfo, value);
    else removeFilter(filterInfo);
  };
  return (
    <RadioGroup
      className={mergeClass('filter-control', 'radio-list-filter', className)}
      id={`radio-list-${filterInfo.id}`}
      value={value}
      onChange={onSelect}
      name={`radio-list-${filterInfo.id}`}
      disabled={filterInfo.disabled}
      data-testid="filter"
      data-filter-id={filterInfo.id}
      data-column-id={filterInfo.column}
    >
      {originalOptions.map((opt, idx) => (
        <Radio
          key={idx}
          onChange={onSelect}
          value={opt.value}
          disabled={filterInfo.disabled}
          name={`radio-list-${filterInfo.id}`}
        >
          {opt.label}
        </Radio>
      ))}
    </RadioGroup>
  );
};
export default memo(RadioGroupFilter);
