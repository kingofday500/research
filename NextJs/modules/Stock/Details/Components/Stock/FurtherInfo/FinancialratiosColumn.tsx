import infoDescription from 'config/api/realData/tooltipInfo.json';
import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const FinancialratiosColumn = () => {
  const { t } = useTranslation();
  const { furtherInfo } = useContext(context) ?? {};

  const secondCol = [
    {
      label: 'P/E',
      info: infoDescription['PE'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="P/E"
          value={furtherInfo?.pToE!}
        />
      ),
    },
    {
      label: 'peGroup',
      info: infoDescription['PEGroup'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="peGroup"
          value={furtherInfo?.pToEGroup!}
        />
      ),
    },
    {
      label: 'EPS',
      info: infoDescription['EPS'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="EPS"
          value={furtherInfo?.eps!}
        />
      ),
    },
    {
      label: 'P/S',
      info: infoDescription['PS'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="P/S"
          value={furtherInfo?.pToS!}
        />
      ),
    },
    {
      label: 'P/B',
      // info: infoDescription['PS'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="P/B"
          value={furtherInfo?.pToB!}
        />
      ),
    },
    {
      label: 'P/D',
      // info: infoDescription['PS'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="P/D"
          value={furtherInfo?.pToD!}
        />
      ),
    },
    {
      label: 'ROE',
      // info: infoDescription['PS'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="ROE"
          value={furtherInfo?.roe!}
        />
      ),
    },
    {
      label: 'ROA',
      // info: infoDescription['PS'],
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="ROA"
          value={furtherInfo?.roa!}
        />
      ),
    },
  ];
  return (
    <ListMoreInfo
      title={
        <LabelItem
          className="only-desktop"
          label={t('financialRatio')}
          color={'var(--turquise)'}
        />
      }
      list={secondCol}
    />
  );
};
export default FinancialratiosColumn;
