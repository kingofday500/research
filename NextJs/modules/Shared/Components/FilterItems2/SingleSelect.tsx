import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/single-select.module.scss';
import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Select } from 'react-kod';
const SingleSelect = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps<
  string[]
>) => {
  const value = prevValue?.toString() ?? '';
  const originalOptions = useMemo(() => {
    let opts: { value: string; label: string }[] = [];
    if (filterInfo.data)
      filterInfo.data.forEach((x: any) => {
        opts.push({
          value: x,
          label: x,
        });
      });
    return opts;
  }, []);
  const { t } = useTranslation();
  const onSelect = (value: string) => {
    if (value) addFilter(filterInfo, value);
    else removeFilter(filterInfo);
  };
  return (
    <div
      className={mergeClass(styles.singleSelectFilter, 'filter-control')}
      id={`single-select-${filterInfo.id}`}
      {...rest}
    >
      <Select
        popupTargetId={modalId}
        value={value}
        placeholder={t('select')}
        onChange={onSelect}
        disabled={filterInfo.disabled}
        searchable
        data-testid="filter"
        data-filter-id={filterInfo.id}
        data-column-id={filterInfo.column}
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
