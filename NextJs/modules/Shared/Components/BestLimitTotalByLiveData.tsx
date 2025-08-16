import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SymbolLiveDataContext from '../Context/SymbolLiveDataContext';
import { BestLimitTotal } from '../Models';
import { WebSocketEvents } from '../Models/WebSocket';
import CombinedProgressesWithLabels from './CombinedProgressesWithLabels';
import PushAnimation from './PushAnimation';
const BestLimitTotalByLiveData = ({
  data,
  instrumentIsin,
}: {
  data?: BestLimitTotal;
  instrumentIsin: string;
}) => {
  const [liveValue, updater] = useState<BestLimitTotal | undefined>(data);
  const { t } = useTranslation();
  const ctx = useContext(SymbolLiveDataContext);
  useEffect(() => {
    updater(data);
    ctx.sub({
      event: WebSocketEvents.bestLimitIntegration,
      id: instrumentIsin as string,
      prop: 'bestLimitIntegration',
      updater: updater,
    });
    return () => {
      ctx.unsub({
        event: WebSocketEvents.bestLimitIntegration,
        id: instrumentIsin as string,
        prop: 'bestLimitIntegration',
      });
    };
  }, [instrumentIsin]);
  const sumVolume =
    Number(liveValue?.buyTotalQuantity) + Number(liveValue?.sellTotalQuantity);

  const itemProgress = [
    {
      color: 'var(--red)',
      percent:
        sumVolume && (Number(liveValue?.sellTotalQuantity) / sumVolume) * 100,
      text: (
        <PushAnimation
          type="bigNum"
          value={liveValue?.sellTotalQuantity}
          options={{
            suffix: t('supplyVolume'),
          }}
        />
      ),
      exteraLabel: liveValue?.sellTotalOrders ? (
        <PushAnimation
          type="bigNum"
          value={liveValue?.sellTotalOrders}
          options={{
            suffix: t('total'),
          }}
        />
      ) : undefined,
    },
    {
      color: 'var(--green)',
      percent:
        sumVolume && (Number(liveValue?.buyTotalQuantity) / sumVolume) * 100,
      text: (
        <PushAnimation
          type="bigNum"
          value={liveValue?.buyTotalQuantity}
          options={{
            prefix: t('demandVolume'),
          }}
        />
      ),
      exteraLabel: liveValue?.buyTotalOrders ? (
        <PushAnimation
          type="bigNum"
          value={liveValue?.buyTotalOrders}
          options={{
            prefix: t('total'),
          }}
        />
      ) : undefined,
    },
  ];

  return liveValue?.buyTotalQuantity != null &&
    liveValue?.sellTotalQuantity != null ? (
    <CombinedProgressesWithLabels
      items={itemProgress}
      height={6}
      columnReverse
      spaceBetweenLabels
    />
  ) : null;
};

export default BestLimitTotalByLiveData;
