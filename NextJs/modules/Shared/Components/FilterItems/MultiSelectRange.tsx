import { TFilterProps } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/filter-items2/multiselect-range.module.scss';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, MultiSelect, SliderRange } from 'react-kod';
import ManageNumber from '../ManageNumber';
const MultiSelectRange = ({
  modalId,
  column,
  addFilter,
  removeFilter,
  prevValue,
  disabled,
}: TFilterProps) => {
  const selectedValues: string[] =
    prevValue?.[0].map((x: any) => x?.toString()) ?? [];
  const range = prevValue?.[1] ?? [0, 100];
  //const [selectedValues, setSelectedValues] = useState<string[]>([]);
  //const [range, setRange] = useState<[number, number]>([0, 100]);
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
  const onSelect = (values: string[]) => {
    //setSelectedValues(values);
    if (values.length > 0) {
      addFilter(column, [values, [0, 100]]);
    } else removeFilter(column);
    //setRange([0, 100]);
  };
  const onRangeChange = (values: [number, number]) => {
    //setRange(values);
    addFilter(column, [selectedValues, values]);
  };
  useEffect(() => {
    if (prevValue) {
      //setSelectedValues(prevValue[0].map((x: any) => x?.toString()));
      //setRange(prevValue[1]);
    }
  }, []);
  return (
    <div
      className={styles.multiselectRangeFilter}
      id={`multiselect-range-${column.id}`}
    >
      <MultiSelect
        popupTargetId={modalId}
        label={column.filterTitle ?? undefined}
        values={selectedValues}
        placeholder={t('select')}
        onChange={onSelect}
        disabled={disabled}
        searchable
        data-testid="filter"
        data-column-id={column.id}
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
        <label className="lbl">{column.subTitle}</label>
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
            disabled={!selectedValues.length || disabled}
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
export default MultiSelectRange;
