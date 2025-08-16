import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/single-select.module.scss';
import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';
const SingleSelect = ({
  modalId,
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
}: TFilterProps) => {
  const value = prevValue?.toString() ?? '';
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
  const { t } = useTranslation();
  const onSelect = (value: string) => {
    if (value) addFilter(column, value);
    else removeFilter(column);
  };
  return (
    <div
      className={mergeClass(styles.singleSelectFilter, 'filter-control')}
      id={`single-select-${column.id}`}
    >
      <Select
        popupTargetId={modalId}
        value={value}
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
    </div>
  );
};
export default memo(SingleSelect);
