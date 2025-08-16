import { mergeClass } from 'helpers/utils/string';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/single-select.module.scss';
import { ChangeEvent, memo, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox, Select } from 'react-kod';
const SingleSelectWithToggle = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps<
  [
    string,
    string[],
  ]
>) => {
  const checkBoxLabel = useMemo(() => {
    try {
      return filterInfo.data[0];
    } catch (e) {
      console.log(e);
      return '';
    }
  }, []);
  const originalOptions = useMemo(() => {
    try {
      let opts: { value: string; label: string }[] = [];
      if (filterInfo.data)
        filterInfo.data[1].forEach((x: any) => {
          opts.push({
            value: x,
            label: x,
          });
        });
      return opts;
    } catch (e) {
      console.log(e);
      return [];
    }
  }, []);

  const value = prevValue ?? originalOptions[0].label;
  const [disabled, toggleDisabled] = useState<boolean>(false);
  const { t } = useTranslation();
  const onSelect = (value: string) => {
    addFilter(filterInfo, value);
  };
  const onToggleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    if (!checked) {
      removeFilter(filterInfo);
    } else if (originalOptions.length) {
      addFilter(filterInfo, originalOptions[0].value);
    }
    toggleDisabled(!checked);
  };
  useEffect(() => {
    if (prevValue == null) {
      toggleDisabled(true);
    }
  }, [prevValue]);

  return (
    <div
      className={mergeClass(styles.singleSelectFilter, 'filter-control')}
      id={`single-select-with-toggle-${filterInfo.id}`}
      {...rest}
    >
      <Checkbox
        data-testid="filter"
        data-filter-id={filterInfo.id}
        data-column-id={filterInfo.column}
        checked={!disabled}
        onChange={onToggleChange}
        className={styles.checkbox}
      >
        {checkBoxLabel}
      </Checkbox>
      <Select
        popupTargetId={modalId}
        value={value}
        placeholder={t('select')}
        onChange={onSelect}
        disabled={disabled}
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
export default memo(SingleSelectWithToggle);
