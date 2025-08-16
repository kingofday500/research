import infoDescription from 'config/api/realData/tooltipInfo.json';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

const SymbolListMoreData = () => {
  const { symbolTradingInfo } = useContext(context) ?? {};
  const { t } = useTranslation();

  const firstCol = [
    {
      label: 'tradesCount',
      e2eId: 'tradesCount',
      value: (
        <LiveDataValue
        value={symbolTradingInfo?.tradeCount ?? 0}
          event={WebSocketEvents.stockClosePrice}
          id={symbolTradingInfo?.instrumentIsin as string}
          prop="tradesNumber"
          options={{ disableColor: true, hasShadowOnChange: false }}
          type="simple"
        />
      ),
      // value: <PushAnimation type="simple" value={tradeCount} options={{ disableColor: true, visitableShadowAnimation: false }} />,
    },
    {
      label: 'marketValue',
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t('baseCurrency')}
          data-e2e-id="marketValue"
          value={symbolTradingInfo?.marketCapital}

        />
      ),
    },
    {
      info: `${infoDescription.transferOfOwnership}`,
      label: 'ownershipChange',
      value: (
        <ManageNumber
          type='number'
          data-e2e-id="ownershipChange"
          value={symbolTradingInfo?.ownershipChangePercentage}
          option={{
            suffix: '%',

          }}
        />
      ),
    },
    {
      label: 'realInFlowAndOutFlowNet',
      info: `${infoDescription.realCashFlowWithoutDay}`,
      value: (
        <ManageNumber
          type='bigNum'
          tooltipPrefix={t('baseCurrency')}
          data-e2e-id="realInFlowAndOutFlowNet"
          value={symbolTradingInfo?.maximumCashFlow!}

        />
      ),
    },
  ];
  return <ListMoreInfo hasheight list={firstCol} />;
};
export default SymbolListMoreData;
