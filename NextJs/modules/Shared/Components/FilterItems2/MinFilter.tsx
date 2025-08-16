import CustomNumberInput from 'modules/Shared/Components/CustomNumberInput';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import { TFilterProps } from 'modules/Shared/Models/Screener2';
import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SingleSelect = ({
  filterInfo,
  addFilter,
  removeFilter,
  prevValue,
  modalId,
  className,
  ...rest
}: TFilterProps) => {
  const { t } = useTranslation();
  const [value, setValue] = useState('');
  const onChange = (value: string) => {
    setValue(value);
    if (value) addFilter(filterInfo, value);
    else removeFilter(filterInfo);
  };
  const suffix = (
    <span className="input-suffix-container">
      {filterInfo.suffix}
      <InfoTooltip title={filterInfo.tooltip!} />
    </span>
  );
  return (
    <div
      className="filter-control min-filter"
      id={`min-filter-${filterInfo.id}`}
      {...rest}
    >
      <CustomNumberInput
        suffix={suffix}
        placeholder={t('enterTheValue')}
        className="ltr-elm"
        type="number"
        value={value}
        onChange={onChange}
        size="large"
        disabled={filterInfo.disabled}
        data-testid="filter"
        data-column-id={filterInfo.id}
      />
    </div>
  );
};
export default memo(SingleSelect);
