import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/multiselect.module.scss';
import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from 'react-kod';

const MultiSelectFilter = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  showOptionOrder,
  ...rest
}: TFilterProps<string[]> & { showOptionOrder?: boolean }) => {
  const originalOptions = useMemo(() => {
    let opts: { value: string; label: string }[] = [];
    if (filterInfo.data && Array.isArray(filterInfo.data))
      filterInfo.data.forEach((x: any) => {
        opts.push({
          value: x,
          label: x,
        });
      });
    return opts;
  }, []);
  const { t } = useTranslation();
  const values = prevValue?.map((x: any) => x.toString());
  const onSelect = (values: string[]) => {
    if (values.length) addFilter(filterInfo, values);
    else removeFilter(filterInfo);
  };
  return (
    <div
      className={mergeClass(styles.multiselectControl, 'filter-control')}
      id={`multiselect-${filterInfo.id}`}
      data-testid={`filter-${filterInfo.id}`}
      {...rest}
    >
      <MultiSelect
        popupTargetId={modalId}
        values={values}
        placeholder={t('select')}
        onChange={onSelect}
        disabled={filterInfo.disabled}
        searchable
        showOptionOrder={showOptionOrder}
        data-testid="filter"
        data-filter-id={filterInfo.id}
        data-column-id={filterInfo.column}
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
