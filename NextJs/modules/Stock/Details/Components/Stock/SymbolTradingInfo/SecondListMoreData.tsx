import infoDescription from 'config/api/realData/tooltipInfo.json';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const SecondListMoreData = () => {
  const { symbolTradingInfo } = useContext(context) ?? {};
  const { t } = useTranslation();

  const secondCol = [
    {
      label: 'realPurchasePerCapita',
      info: `${infoDescription.perCapitaBuy}`,
      value: (
        <ManageNumber
          type="bigNum"
          data-e2e-id="realPurchasePerCapita"
          value={symbolTradingInfo?.individualBuyPerCapita!}
        />
      ),
    },
    {
      label: 'realBuyPower',
      info: `${infoDescription.realBuyPower}`,
      value: (
        <ManageNumber
          type="number"
          data-e2e-id="realBuyPower"
          value={symbolTradingInfo?.customerPowerByFormula}
        />
      ),
    },
    {
      label: 'netRealBuy',
      info: `${infoDescription.netRealBuy}`,
      value: (
        <ManageNumber
          type="bigNum"
          tooltipPrefix={t('baseCurrency')}
          data-e2e-id="netRealBuy"
          value={symbolTradingInfo?.individualBuyMinusSellPerCapital}
        />
      ),
    },
  ];
  return <ListMoreInfo hasheight list={secondCol} />;
};
export default SecondListMoreData;
