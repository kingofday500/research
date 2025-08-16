import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { IndustryDetailsContext } from '../../Context';

const ListThirdColumn = () => {
  const { t } = useTranslation();
  const { furtherInfo } = useContext(IndustryDetailsContext) ?? {};
  const thirdCol = [
    {
      label: 'monthlyValueAverage',
      value: (
        <ManageNumber
          type='number' value={furtherInfo?.averageValue30D!}
        />
      ),
    },
    {
      label: 'threeMonthsValueAverage',
      value: (
        <ManageNumber
          type='number'
          value={furtherInfo?.averageValue90D!}
        />
      ),
    },
    {
      label: 'oneYearValueAverage',
      value: (
        <ManageNumber
          type='number'
          value={furtherInfo?.averageValue1Y!}

        />
      ),
    },
  ];
  return (
    <ListMoreInfo
      title={
        <LabelItem className='only-desktop' label={t('valueAverage')} color={'var(--orange)'} />
      }
      list={thirdCol}
    />
  );
};
export default ListThirdColumn;
