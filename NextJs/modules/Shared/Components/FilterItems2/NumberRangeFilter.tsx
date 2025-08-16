import { mergeClass } from 'helpers/utils/string';
import CustomNumberInput from 'modules/Shared/Components/CustomNumberInput';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/number-range.module.scss';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';
const NumberRangeFilter = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps<[number | null, number | null] | undefined>) => {
  const values = prevValue?.map((x: any) => x?.toString()) ?? ['', ''];
  const { t } = useTranslation();
  const checkValidation = (value: string, type: 'from' | 'to'): string => {
    if (value === '') return '';
    const v = parseFloat(value);
    const min = filterInfo.data?.[0];
    const max = filterInfo.data?.[1];
    if (type === 'from') {
      if (typeof min !== 'undefined' && min !== null && v < min)
        return t('exceedBoundry');
      else if (typeof max !== 'undefined' && max !== null && v < max) {
        return t('exceedBoundry');
      }
    } else {
      if (typeof max !== 'undefined' && max !== null && v > max)
        return t('exceedBoundry');
      else if (typeof min !== 'undefined' && min !== null && v < min) {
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
    if (newValues.every((x) => x === '')) removeFilter(filterInfo);
    else
      addFilter(
        filterInfo,
        newValues.map((x: string) => (x !== '' ? parseFloat(x) : x))
      );
  };
  return (
    <div
      className={mergeClass(
        styles.numberRangeFilter,
        className,
        'filter-control',
        'range-w-120'
      )}
      id={`range-filter-${filterInfo.id}`}
      data-testid={`range-filter-${filterInfo.id}`}
      {...rest}
    >
      <div className="input-group">
        <span className="lbl">{t('from')}</span>
        <CustomNumberInput
          suffix={<span>{filterInfo.suffix}</span>}
          className="ltr-elm"
          name="from"
          value={values[0]}
          onChange={(v) => onInputChange(v, 'from')}
          size="middle"
          autoComplete="off"
          min={filterInfo.data?.[0]}
          hasError={!!checkValidation(values[0], 'from')}
          disabled={filterInfo.disabled}
          data-testid="filter"
          data-filter-id={filterInfo.id}
          data-column-id={filterInfo.column}
        />
      </div>
      <div className="input-group">
        <span className="lbl till">{t('till')}</span>
        <CustomNumberInput
          suffix={filterInfo.suffix}
          name="to"
          className="ltr-elm"
          value={values[1]}
          onChange={(v) => onInputChange(v, 'to')}
          size="middle"
          autoComplete="off"
          max={filterInfo.data?.[1]}
          hasError={!!checkValidation(values[1], 'to')}
          disabled={filterInfo.disabled}
          data-testid="filter"
          data-filter-id={filterInfo.id}
          data-column-id={filterInfo.column}
        />
      </div>
    </div>
  );
};
export default memo(NumberRangeFilter);
