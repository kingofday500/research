import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import sharedContext from 'modules/Shared/Context';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/stock-info.module.scss';
import { useCallback, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IndexData } from '../Models/IndexAreaSplineCharts';
import PushAnimation from './PushAnimation';
enum MarketType {
  stock = 'stock',
  otc = 'otc',
  equalWeightIndex = 'equalWeightIndex',
}
const TodayInfo = ({
  data,
  market,
  withoutTradesValue,
  className,
}: {
  data: IndexData;
  market: 'stock' | 'otc' | 'equalWeightIndex';
  withoutTradesValue?: boolean;
  className?: string;
}) => {
  const { t } = useTranslation();
  const { socket } = useContext(sharedContext);

  const [indexData, setIndexData] = useState(data);

  // console.log(market=== "stock" ?indexData :"");
  const handleIndexData = useCallback((data: IndexData) => {
    setIndexData(data);
  }, []);
  useEffect(() => {
    if (!socket || !isFeatureConfirmed(featuresEnum.socket)) return;
    if (MarketType.stock === market) {
      socket
        .off(WebSocketEvents.bourseIndex, handleIndexData)
        .on(WebSocketEvents.bourseIndex, handleIndexData);
    } else if (MarketType.otc === market) {
      socket
        .off(WebSocketEvents.otcIndex, handleIndexData)
        .on(WebSocketEvents.otcIndex, handleIndexData);
    } else if (MarketType.equalWeightIndex === market) {
      socket
        .off(WebSocketEvents.equalWeightIndex, handleIndexData)
        .on(WebSocketEvents.equalWeightIndex, handleIndexData);
    }
    return () => {
      if (!socket) return;
      if (MarketType.stock === market) {
        socket.off(WebSocketEvents.bourseIndex, handleIndexData);
      } else if (MarketType.otc === market) {
        socket.off(WebSocketEvents.otcIndex, handleIndexData);
      } else if (MarketType.equalWeightIndex === market) {
        socket.off(WebSocketEvents.equalWeightIndex, handleIndexData);
      }
    };
  }, [socket, data]);
  return (
    <div
      className={`${className ? `${className} ` : ''}stock-info ${styles.stock_info}`}
    >
      <div className={styles.info1}>
        <span className={styles.amount_label}>{t('amount')}:</span>
        <big>
          <PushAnimation
            type="upDownChange"
            value={indexData?.lastIndex as number}
            options={{ decimalLength: 0 }}
          />
        </big>
        <div className={styles.changes}>
          <span className={styles.percent}>
            <PushAnimation
              type="percent"
              options={{
                hasShadowOnChange: false,
                hasChevronIcon: true,
              }}
              value={indexData?.changePercent}
            // options={{
            //   hasChevronIcon: true,
            // }}
            />
          </span>
          <span className={styles.price}>
            <PushAnimation
              type="simple"
              value={indexData?.changePrice}
              options={{
                addPositiveSign: true,
                compareWithZero: true,
                hasShadowOnChange: true,
                disableColor: false,
              }}
            />
          </span>
        </div>
      </div>
      {market === MarketType.equalWeightIndex || withoutTradesValue ? (
        <></>
      ) : (
        <div className={styles.info2}>
          <label>{t('tradesValue')}:</label>
          <ManageNumber
            type='bigNum'
            redGreenColor
            value={data?.tradeValue}
            option={{
              decimalLength: 0,
              prefix: t("baseCurrency")
            }}
          />
        </div>
      )}
    </div>
  );
};

export default TodayInfo;
