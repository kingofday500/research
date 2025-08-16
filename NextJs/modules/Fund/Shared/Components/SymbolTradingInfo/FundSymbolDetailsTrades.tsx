import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { useTranslation } from 'react-i18next';
import ListMoreInfo from '../../../../Shared/Components/ListMoreInfo';

type Props = {
  symbolDetailsTradesData: {
    bubbleLive: number;
    tradeCount: number;
    tradeCapital: number;
    tradeQuantity: number;
    instrumentIsin: string;
  };
};
const FundSymbolDetailsTrades = ({ symbolDetailsTradesData }: Props) => {
  const { t } = useTranslation();

  const list = [
    {
      label: 'bubbleLive',
      e2eId: 'bubbleLiveSymbolTradingInfo',
      info: 'priceBubbleTooltip',
      value: (
        <LiveDataValue
          value={symbolDetailsTradesData?.bubbleLive}
          event={WebSocketEvents.stockLastPrice}
          prop="bl"
          type="percent"
          id={symbolDetailsTradesData?.instrumentIsin as string}
          // options={{
          //   disableColor: true,
          //   visitableShadowAnimation: false,
          // }}
        />
      ),
    },
    {
      label: 'tradesVolume',
      e2eId: 'tradeQuantity',
      value: (
        <LiveDataValue
          value={symbolDetailsTradesData?.tradeQuantity}
          event={WebSocketEvents.stockClosePrice}
          prop="tradesQuantity"
          type="bigNum"
          id={symbolDetailsTradesData?.instrumentIsin as string}
          options={{
            suffix: t('stock'),
            hasShadowOnChange: false,
          }}
        />
      ),
      // value: <PushAnimation type="simple" value={tradesQuantity} options={{ prefix: t("stock"),disableColor:true,visitableShadowAnimation: false }} />,
    },
    {
      label: 'tradesValue',
      e2eId: 'tradeCapitalSymbolTradingInfo',
      value: (
        <LiveDataValue
          type="bigNum"
          value={symbolDetailsTradesData?.tradeCapital ?? 0}
          event={WebSocketEvents.stockClosePrice}
          prop="totalTradeValue"
          id={symbolDetailsTradesData?.instrumentIsin as string}
          options={{
            hasShadowOnChange: false,
            prefixTooltip: t('baseCurrency'),
          }}
        />
      ),
      // value: <PushAnimation type="bigNum" value={tradeCapital} options={{ prefix: t("baseCurrency"), disableColor: true, visitableShadowAnimation: false }} />,
    },
    {
      label: 'tradesCount',
      e2eId: 'tradesCount',
      // visible:false,
      value: (
        <LiveDataValue
          type="simple"
          value={symbolDetailsTradesData?.tradeCount ?? 0}
          event={WebSocketEvents.stockClosePrice}
          prop="tradesNumber"
          id={symbolDetailsTradesData?.instrumentIsin as string}
          options={{
            // prefix: t('baseCurrency'),
            disableColor: true,
            hasShadowOnChange: false,
          }}
        />
      ),
    },
  ];

  return (
    <div>
      <ListMoreInfo hasheight list={list} />
    </div>
  );
};
export default FundSymbolDetailsTrades;
