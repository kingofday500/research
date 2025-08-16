import CustomNumberInput from 'modules/Shared/Components/CustomNumberInput';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import { TFilterProps } from 'modules/Shared/Models/Screener';
import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SingleSelect = ({
  column,
  addFilter,
  removeFilter,
  prevValue,
  checkForPrev = true,
  disabled,
}: TFilterProps & { checkForPrev?: boolean }) => {
  const { t } = useTranslation();
  const [value, setValue] = useState('');
  const onChange = (value: string) => {
    setValue(value);
    if (value) addFilter(column, value);
    else removeFilter(column);
  };
  const suffix = (
    <span className="input-suffix-container">
      {column.suffix}
      <InfoTooltip title={column.tooltip!} />
    </span>
  );
  useEffect(() => {
    if (checkForPrev && prevValue) setValue(prevValue);
  }, []);
  return (
    <div className="filter-control min-filter" id={`min-filter-${column.id}`}>
      <CustomNumberInput
        suffix={suffix}
        placeholder={t('enterTheValue')}
        className="ltr-elm"
        type="number"
        value={value}
        onChange={onChange}
        size="large"
        disabled={disabled}
        data-testid="filter"
        data-column-id={column.id}
      />
    </div>
  );
};
export default memo(SingleSelect);
