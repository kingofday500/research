import { mergeClass } from 'helpers/utils/string';
import CustomNumberInput from 'modules/Shared/Components/CustomNumberInput';
import { TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/number-range.module.scss';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';
const NumberRangeFilter = ({
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
}: TFilterProps) => {
  const values = prevValue?.map((x: any) => x?.toString()) ?? ['', ''];
  const { t } = useTranslation();
  const checkValidation = (value: string, type: 'from' | 'to'): string => {
    if (value === '') return '';
    const v = parseFloat(value);
    if (type === 'from') {
      if (column?.data?.[0] && v < parseFloat(column?.data[0]))
        return t('exceedBoundry');
      else if (values[1] && v > parseFloat(values[1])) {
        return t('exceedBoundry');
      }
    } else {
      if (column?.data?.[1] && v > parseFloat(column?.data[1]))
        return t('exceedBoundry');
      else if (values[0] && v < parseFloat(values[0])) {
        return t('exceedBoundry');
      }
    }
    return '';
  };
  const onInputChange = (value: string, name: string) => {
    let newValues: [string, string] = ['', ''];
    if (name === 'from') {
      newValues = [value, values[1]];
    } else {
      newValues = [values[0], value];
    }
    if (newValues.every((x) => x === '')) removeFilter(column);
    else
      addFilter(
        column,
        newValues.map((x: string) => (x !== '' ? parseFloat(x) : x))
      );
  };
  return (
    <div
      className={mergeClass(
        styles.numberRangeFilter,
        'filter-control',
        'range-w-120'
      )}
      id={`range-filter-${column.id}`}
      data-testid={`range-filter-${column.filterTitle}`}
    >
      <div className="input-group">
        <span className="lbl">{t('from')}</span>
        <CustomNumberInput
          suffix={<span>{column.suffix}</span>}
          //placeholder={placeholder}
          className="ltr-elm"
          name="from"
          value={values[0]}
          onChange={(v) => onInputChange(v, 'from')}
          size="middle"
          autoComplete="off"
          min={column.data?.[0]}
          hasError={!!checkValidation(values[0], 'from')}
          disabled={disabled}
          data-testid="filter"
          data-column-id={column.id}
        />
      </div>
      <div className="input-group">
        <span className="lbl till">{t('till')}</span>
        <CustomNumberInput
          suffix={column.suffix}
          name="to"
          className="ltr-elm"
          value={values[1]}
          onChange={(v) => onInputChange(v, 'to')}
          size="middle"
          autoComplete="off"
          max={column.data?.[1]}
          hasError={!!checkValidation(values[1], 'to')}
          disabled={disabled}
          data-testid="filter"
          data-column-id={column.id}
        />
      </div>
    </div>
  );
};
export default memo(NumberRangeFilter);
