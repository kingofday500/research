import { Select } from 'react-kod';

import { mergeClass } from 'helpers/utils/string';
import { DataTypeEnum, TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/single-select-number-range.module.scss';
import { memo, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CustomNumberInput from '../CustomNumberInput';
const SingleSelectNumberRange = ({
  modalId,
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
}: TFilterProps) => {
  const { t } = useTranslation();
  const originalOptions = useMemo(() => {
    let opts: { value: string; label: string }[] = [];
    if (column.data)
      column.data.forEach((x: any) => {
        opts.push({
          value: x.Key,
          label: x.Value,
        });
      });
    return opts;
  }, []);
  const [target, setTarget] = useState(prevValue?.[0] ?? '');
  const range = prevValue?.[1] ?? [null, null];
  const checkValidation = (value: string, type: 'from' | 'to'): string => {
    if (value === '') return '';
    const v = parseFloat(value);
    if (type === 'from') {
      if (column?.data[0] && v < parseFloat(column?.data[0]))
        return t('exceedBoundry');
      else if (range[1] && v > parseFloat(range[1])) {
        return t('exceedBoundry');
      }
    } else {
      if (column?.data[1] && v > parseFloat(column?.data[1]))
        return t('exceedBoundry');
      else if (range[0] && v < parseFloat(range[0])) {
        return t('exceedBoundry');
      }
    }
    return '';
  };
  const onSelect = (value: string) => {
    if (!value) {
      removeFilter(column);
    } else {
      setTarget(value);
      if (range && range.some((x: any) => x !== null))
        addFilter(column, [value, range]);
      else removeFilter(column);
    }
  };
  const onInputChange = (value: string, name: string) => {
    if (column.dataType === DataTypeEnum.Percent && parseFloat(value) > 100)
      return;
    let newValues: [number | null, number | null] = [null, null];
    const v = value !== '' ? parseFloat(value) : null;
    if (name === 'from') newValues = [v, range[1]];
    else newValues = [range[0], v];
    if (newValues.some((x) => x !== null)) {
      addFilter(column, [
        target,
        newValues.map((x) => (x !== null ? x : null)),
      ]);
    } else removeFilter(column);
  };
  return (
    <div
      className={mergeClass(
        styles.singleSelectNumberRangeFilter,
        'filter-control'
      )}
      id={`single-select-${column.id}`}
    >
      <Select
        popupTargetId={modalId}
        value={target}
        placeholder={t('select')}
        onChange={onSelect}
        disabled={disabled}
        searchable
        data-testid="filter"
        data-column-id={column.id}
      >
        {originalOptions.map((x, idx) => (
          <Select.Option key={idx} value={x.value}>
            {x.label}
          </Select.Option>
        ))}
      </Select>
      <div className={styles.ranges}>
        <div className="input-group">
          <span className="lbl">{t('from')}</span>
          <CustomNumberInput
            suffix={<span>{column.suffix}</span>}
            //placeholder={placeholder}
            className="ltr-elm"
            name="from"
            value={range[0]?.toString()}
            onChange={(v) => onInputChange(v, 'from')}
            size="middle"
            autoComplete="off"
            hasError={!!checkValidation(range[0], 'from')}
            min={range[1] ?? undefined}
            disabled={disabled || !target}
          />
        </div>
        <div className="input-group">
          <span className="lbl till">{t('till')}</span>
          <CustomNumberInput
            suffix={column.suffix}
            name="to"
            className="ltr-elm"
            value={range[1]?.toString()}
            onChange={(v) => onInputChange(v, 'to')}
            size="middle"
            autoComplete="off"
            hasError={!!checkValidation(range[1], 'to')}
            min={range[0] ?? undefined}
            disabled={disabled || !target}
          />
        </div>
      </div>
    </div>
  );
};
export default memo(SingleSelectNumberRange);
