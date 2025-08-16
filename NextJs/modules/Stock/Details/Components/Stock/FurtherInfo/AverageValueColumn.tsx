import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const AverageValueColumn = () => {
  const { t } = useTranslation();
  const { furtherInfo } = useContext(context) ?? {};

  const fourthCol = [
    {
      label: 'weeklyValueAverage',
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("baseCurrency")}
          data-e2e-id="weeklyValueAverage"
          value={furtherInfo?.capitalAvg7Days!}
        />
      ),
    },
    {
      label: 'monthlyValueAverage',
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("baseCurrency")}
          data-e2e-id="monthlyValueAverage"
          value={furtherInfo?.capitalAvg30Days!}
        />
      ),
    },
    {
      label: 'threeMonthsValueAverage',
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("baseCurrency")}
          data-e2e-id="threeMonthsValueAverage"
          value={furtherInfo?.capitalAvg90Days!}
        />
      ),
    },
  ];
  return (
    <ListMoreInfo
      title={
        <LabelItem className='only-desktop' label={t('valueAverage')} color={'var(--blue)'} />
      }
      list={fourthCol}
    />
  );
};
export default AverageValueColumn;
