import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const BaseInfoColumn = () => {
  const { t } = useTranslation();
  const { furtherInfo } = useContext(context) ?? {};

  const firstCol = [
    {
      label: 'baseVolume',
      // hidden: !data?.purchaseNavPerShareVisible,
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t("stock")}
          data-e2e-id="baseVolume"
          value={furtherInfo?.baseVolume!}
        />
      ),
    },
    {
      label: 'sharesCount',
      value: (
        <ManageNumber
          type='number'
          data-e2e-id="sharesCount"
          value={furtherInfo?.stocksCount}

        />
      ),
    },
    {
      label: 'floatingPercent',
      value: (
        <ManageNumber
          type='number'
          data-e2e-id="floatingPercent"
          value={furtherInfo?.floatingStocksPercent}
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
        <LabelItem className='only-desktop' label={t('basicInformation')} color={'var(--purple)'} />
      }
      list={firstCol}
    />
  );
};
export default BaseInfoColumn;
