import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { IndustryDetailsContext } from '../../Context';

const ListFirstColumn = () => {
  const { t } = useTranslation();

  const { furtherInfo } = useContext(IndustryDetailsContext) ?? {};
  const firstCol = [
    {
      label: 'P/E',
      // hidden: !data?.purchaseNavPerShareVisible,
      value: (
        <ManageNumber
          type='bigNum'
          value={furtherInfo?.ptoE!}
        />
      ),
    },
    {
      label: 'P/B',
      info: 'test',
      value: (
        <ManageNumber
          type='bigNum' value={furtherInfo?.ptoB}

        />
      ),
    },
    {
      label: 'ROE',
      info: 'test',
      value: (
        <ManageNumber
          type='bigNum'
          value={furtherInfo?.roe}
          option={{
            suffix: '%',
          }}
        />
      ),
    },
    {
      label: 'P/D',
      info: 'test',
      value: (
        <ManageNumber
          type='bigNum'
          value={furtherInfo?.ptoD}

        />
      ),
    },
    {
      label: 'ROA',
      info: 'test',
      value: (
        <ManageNumber
          type='bigNum'
          value={furtherInfo?.roa}
          option={{
            suffix: '%',
          }}
        />
      ),
    },
    {
      label: 'P/S',
      info: 'test',
      value: (
        <ManageNumber
          type='bigNum'
          value={furtherInfo?.ptoS}

        />
      ),
    },
  ];
  return (
    <ListMoreInfo
      twoColumn
      title={
        <LabelItem className='only-desktop' label={t('financialRatio')} color={'var(--purple)'} />
      }
      list={firstCol}
    />
  );
};
export default ListFirstColumn;
