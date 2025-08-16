import { TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/multiselect-range.module.scss';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, MultiSelect, SliderRange } from 'react-kod';
import ManageNumber from '../ManageNumber';

const MultiSelectSlider = ({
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
  const selectedValues: string[] =
    prevValue?.[0].map((x: any) => x?.toString()) ?? [];
  const range = prevValue?.[1] ?? [0, 100];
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
  const onSelect = (values: string[]) => {
    if (values.length > 0) {
      addFilter(filterInfo, [values, [0, 100]]);
    } else removeFilter(filterInfo);
  };
  const onRangeChange = (values: [number, number]) => {
    addFilter(filterInfo, [selectedValues, values]);
  };
  return (
    <div
      className={styles.multiselectRangeFilter}
      id={`multiselect-range-${filterInfo.id}`}
      {...rest}
    >
      <MultiSelect
        popupTargetId={modalId}
        label={filterInfo.title ?? undefined}
        values={selectedValues}
        placeholder={t('select')}
        onChange={onSelect}
        disabled={filterInfo.disabled}
        searchable
        data-testid="filter"
        data-filter-id={filterInfo.id}
        data-column-id={filterInfo.column}
        suffix={
          selectedValues.length > 0 ? (
            <ul className="sort-icons">
              <li className="lbl">{t('sortBy')}</li>
              <li>
                <Badge size="small" variant="primary">
                  1
                </Badge>
              </li>
              <li>
                <Badge size="small" variant="primary">
                  2
                </Badge>
              </li>
              <li>
                <Badge size="small" variant="primary">
                  3
                </Badge>
              </li>
            </ul>
          ) : null
        }
      >
        {originalOptions.map((x, idx) => (
          <MultiSelect.Option key={idx} value={x.value}>
            {x.label}
          </MultiSelect.Option>
        ))}
      </MultiSelect>
      <div
        className={`slider-wrapper ${!selectedValues.length ? 'disabled' : ''}`}
      >
        <label className="lbl">{filterInfo.subTitle}</label>
        <div className="slider-control">
          <ManageNumber
            type='bigNum'
            className="to"
            value={range[0]}
            option={{
              suffix: range[0] === 0 ? '' : '%',
              decimalLength: 0,
            }}
          />
          <SliderRange
            className="slider"
            onChange={onRangeChange}
            debounceTime={10}
            min={0}
            max={100}
            value={range}
            rtl={true}
            disabled={!selectedValues.length || filterInfo.disabled}
          />
          <ManageNumber
            type='number'
            className="from"
            value={range[1]}
            option={{
              suffix: '%',
              decimalLength: 0,
            }}
          />
        </div>
      </div>
    </div>
  );
};
export default MultiSelectSlider;
