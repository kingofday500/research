import infoDescription from 'config/api/realData/tooltipInfo.json';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useTranslation } from 'react-i18next';
import ListMoreInfo from '../../../../Shared/Components/ListMoreInfo';

type Props = {
  symbolDetailsTradesData: {
    instrumentIsin: string;
    maximumCashFlow: number;
    individualBuyPerCapita: number;
    customerPowerByFormula: number;
    individualBuyMinusSellPerCapital: number;
  };
};
const SecondDetailsTrendList = ({ symbolDetailsTradesData }: Props) => {
  const { t } = useTranslation();

  const secondList = [
    {
      label: 'realInFlowAndOutFlowNet',
      info: infoDescription.realCashFlowWithoutDay,
      value: (
        <ManageNumber
          type='bigNum'
          redGreenColor
          data-e2e-id="realInFlowAndOutFlowNet"
          value={symbolDetailsTradesData?.maximumCashFlow!}
          tooltipPrefix={t('baseCurrency')}

        />
      ),
    },
    {
      label: 'realPurchasePerCapita',
      info: infoDescription.perCapitaBuy,
      value: (
        <ManageNumber
          type='bigNum'
          data-e2e-id="realPurchasePerCapita"
          value={symbolDetailsTradesData?.individualBuyPerCapita!}
        />
      ),
    },
    {
      label: 'realBuyPower',
      info: infoDescription.realBuyPower,
      value: (
        <ManageNumber
          data-e2e-id="realBuyPower"
          type='bigNum'
          value={symbolDetailsTradesData?.customerPowerByFormula}
        />
      ),
    },
    {
      label: 'netRealBuy',
      info: infoDescription.netRealBuy,

      value: (
        <ManageNumber
          type='bigNum'
          data-e2e-id="netRealBuy"
          value={symbolDetailsTradesData?.individualBuyMinusSellPerCapital}
          tooltipPrefix= {t('baseCurrency')}
         
        />
      ),
    },
  ];
  return (
    <div>
      <ListMoreInfo hasheight list={secondList} />
    </div>
  );
};
export default SecondDetailsTrendList;
