import { CustomCellRendererProps } from 'ag-grid-react';
import { thousondSeparator } from 'helpers/utils/string';
import { useTranslation } from 'react-i18next';

const VolumeToOneMonthAverageCell = (params: CustomCellRendererProps) => {
  const { t } = useTranslation();
  return (
    <>
      {thousondSeparator(params.data.suspiciousValue)}{' '}
      {params.data.suspiciousValue > 3 ? (
        <span
          className={params.data.suspiciousValue > 3 ? 'red' : ''}
          dir="rtl"
        >
          <>{t('suspicious')}</>
        </span>
      ) : null}
    </>
  );
};
export default VolumeToOneMonthAverageCell;
