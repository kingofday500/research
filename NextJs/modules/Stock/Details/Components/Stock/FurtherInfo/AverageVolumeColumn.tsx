import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const AverageVolumeColumn = () => {
  const { t } = useTranslation();
  const { furtherInfo } = useContext(context) ?? {};

  const thirdCol = [
    {
      label: 'oneWeekVolumeAverage',
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("stock")}
          data-e2e-id="oneWeekVolumeAverage"
          value={furtherInfo?.volumeAvg7Days!}
        />
      ),
    },
    {
      label: 'monthlyVolumeAverage',
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("stock")}
          data-e2e-id="monthlyVolumeAverage"
          value={furtherInfo?.volumeAvg30Days!}
        />
      ),
    },
    {
      label: 'threeMonthsVolumeAverage',
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("stock")}
          data-e2e-id="threeMonthsVolumeAverage"
          value={furtherInfo?.volumeAvg90Days!}
        />
      ),
    },
  ];
  return (
    <ListMoreInfo
      title={
        <LabelItem className='only-desktop' label={t('volumeAverage')} color={'var(--orange)'} />
      }
      list={thirdCol}
    />
  );
};
export default AverageVolumeColumn;
