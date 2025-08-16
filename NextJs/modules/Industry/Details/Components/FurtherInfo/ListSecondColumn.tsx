import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { IndustryDetailsContext } from '../../Context';

const ListSecondColumn = () => {
  const { t } = useTranslation();

  const { furtherInfo } = useContext(IndustryDetailsContext) ?? {};
  const secondCol = [
    {
      label: 'profitMarginImpure',
      value: (
        <ManageNumber
          type='number'
          value={furtherInfo?.gpMargin}
          option={{
            suffix: '%',
          }}
        />
      ),
    },
    {
      label: 'profitMarginOperational',
      value: (
        <ManageNumber
          type='number'
          value={furtherInfo?.opMargin}
          option={{
            suffix: '%',
          }}
        />
      ),
    },
    {
      label: 'pure',
      value: (
        <ManageNumber
          type='number'
          value={furtherInfo?.npMargin}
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
        <LabelItem className='only-desktop' label={t('profitMargin')} color={'var(--turquise)'} />
      }
      list={secondCol}
    />
  );
};
export default ListSecondColumn;
