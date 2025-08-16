import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const ProfitMarginColumn = () => {
  const { t } = useTranslation();
  const { furtherInfo } = useContext(context) ?? {};

  const profirCol = [
    {
      label: 'impure',
      value: (
        <ManageNumber
          type="number"
          value={furtherInfo?.gpMargin!}
          option={{
            suffix: '%',
          }}
        />
      ),
    },
    {
      label: 'operational',
      value: (
        <ManageNumber
          type="number"
          value={furtherInfo?.volumeAvg30Days!}
          option={{
            suffix: '%',
          }}
        />
      ),
    },
    {
      label: 'net',
      value: (
        <ManageNumber
          type="number"
          value={furtherInfo?.npMargin!}
          option={{
            suffix: '%',
          }}
        />
      ),
    },
  ];
  return (
    <ListMoreInfo
      title={
        <LabelItem
          className="only-desktop"
          label={t('profitMargin')}
          color={'var(--pink)'}
        />
      }
      list={profirCol}
    />
  );
};
export default ProfitMarginColumn;
