import validationDescription from 'config/api/realData/validation.json';
import { mergeClass, replacePlaceholders } from 'helpers/utils/string';
import { DataTypeEnum, TFilterProps } from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/shared/filter-items2/slider-range.module.scss';
import { useMemo, useState } from 'react';
import { SliderRange, useToast } from 'react-kod';
import CustomNumberInput from '../CustomNumberInput';

const SliderFilter = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps<[number | null, number | null] | undefined>) => {
  const [onValid, setOnValid] = useState({ min: false, max: false });
  const toast = useToast();

  const values = prevValue?.map((x: string) => parseFloat(x)) ?? [null, null];

  const boundary = useMemo(() => {
    const [min, max] = filterInfo.data ?? [0, 100];
    return [min ?? 0, max ?? 100];
  }, [filterInfo.data]);

  const [min, max] = [values[0] ?? boundary[0], values[1] ?? boundary[1]];

  const getRangeClassName = (value: number) => {
    if (boundary[0] >= 0) return '';
    return value < 0 ? 'red' : value > 0 ? 'green' : '';
  };

  const checkForShowSuffix =
    boundary[0] === 0 && boundary[1] === 100 && !filterInfo.suffix
      ? min === 0
        ? ''
        : '%'
      : (filterInfo.suffix ?? '');

  const onRangeChange = (values: [number, number]) => {
    const [newMin, newMax] = values;
    if (newMin !== boundary[0] || newMax !== boundary[1])
      addFilter(filterInfo, values);
    else removeFilter(filterInfo);
  };

  const checkValidation = (value: string, type: 'min' | 'max'): string => {
    if (!value) return '';
    const numValue = parseFloat(value);

    if (type === 'min') {
      if (numValue < boundary[0])
        return replacePlaceholders(
          validationDescription.numberRange.lessThanMinLimit,
          { min: boundary[0] }
        );
      if (numValue > max)
        return replacePlaceholders(
          validationDescription.numberRange.moreThanMaxLimit,
          { max }
        );
    } else {
      if (numValue > boundary[1])
        return replacePlaceholders(
          validationDescription.numberRange.moreThanMaxLimit,
          { max: boundary[1] }
        );
      if (numValue < min)
        return replacePlaceholders(
          validationDescription.numberRange.lessThanMinLimit,
          { min }
        );
    }
    return '';
  };

  const onInputChange = (value: number, type: 'min' | 'max') => {
    const isMin = type === 'min';
    const newValue = isMin ? [value, max] : [min, value];

    if (value !== boundary[isMin ? 0 : 1]) {
      const validationMsg = checkValidation(value.toString(), type);
      if (validationMsg) {
        toast.warning({ message: validationMsg, duration: 2000 });
        setOnValid((prev) => ({ ...prev, [type]: true }));
      } else {
        setOnValid((prev) => ({ ...prev, [type]: false }));
        addFilter(filterInfo, newValue);
      }
    } else {
      removeFilter(filterInfo);
    }
  };

  return (
    <div
      className={mergeClass(styles.sliderRangeFilter, 'filter-control')}
      id={`slider-filter-${filterInfo.id}`}
      data-testid={`range-filter-${filterInfo.id}`}
      {...rest}
    >
      <CustomNumberInput
        value={min.toString()}
        onChange={(value) => onInputChange(Number(value), 'min')}
        min={boundary[0]}
        hasError={
          onValid.min || !!checkValidation(values[0]?.toString(), 'min')
        }
        suffix={checkForShowSuffix}
        className={`${styles.to_input} ${getRangeClassName(min)}`}
        data-testid="filter"
        data-column-id={filterInfo.id}
      />
      <SliderRange
        id={`range-slider-${filterInfo.id}`}
        debounceTime={10}
        className="slider"
        onChange={onRangeChange}
        min={boundary[0]}
        max={boundary[1]}
        value={[min, max]}
        disabled={filterInfo.disabled}
        rtl
      />
      <CustomNumberInput
        value={max.toString()}
        onChange={(value) => onInputChange(Number(value), 'max')}
        max={boundary[1]}
        hasError={
          onValid.max || !!checkValidation(values[1]?.toString(), 'max')
        }
        suffix={filterInfo.suffix}
        className={`${styles.from_input} ${getRangeClassName(max)}`}
      />
    </div>
  );
};

export default SliderFilter;
