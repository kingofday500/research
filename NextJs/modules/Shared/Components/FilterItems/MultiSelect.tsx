import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/multiselect.module.scss';
import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from 'react-kod';

const MultiSelectFilter = ({
  modalId,
  showOptionOrder,
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
}: TFilterProps & { showOptionOrder?: boolean }) => {
  const originalOptions = useMemo(() => {
    let opts: { value: string; label: string }[] = [];
    if (column.data && Array.isArray(column.data))
      column.data.forEach((x: any) => {
        opts.push({
          value: x.Key?.toString(),
          label: x?.Value,
        });
      });
    return opts;
  }, []);
  const { t } = useTranslation();
  const values = prevValue?.map((x: any) => x.toString());
  const onSelect = (values: string[]) => {
    if (values.length) addFilter(column, values);
    else removeFilter(column);
  };
  return (
    <div
      className={mergeClass(styles.multiselectControl, 'filter-control')}
      id={`multiselect-${column.id}`}
      data-testid={`filter-${column.filterTitle}`}
    >
      <MultiSelect
        popupTargetId={modalId}
        values={values}
        placeholder={t('select')}
        onChange={onSelect}
        disabled={disabled}
        searchable
        showOptionOrder={showOptionOrder}
        data-testid="filter"
        data-column-id={column.id}
      >
        {originalOptions.map((x, idx) => (
          <MultiSelect.Option key={idx} value={x.value}>
            {x.label}
          </MultiSelect.Option>
        ))}
      </MultiSelect>
    </div>
  );
};
export default memo(MultiSelectFilter);
