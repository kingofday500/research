import isNan from 'helpers/utils/isNan';
import { mergeClass } from 'helpers/utils/string';
import PushAnimation from 'modules/Shared/Components/PushAnimation';
import useSymbolLiveData from 'modules/Shared/Hooks/useSymbolLiveData';
import { LiveDataProp } from 'modules/Shared/Models';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/screener/cells/price-percent.module.scss';
interface PriceAndPercentProp {
  value: any;
  percent?: number | null;
  valuePushInfo?: {
    id: string;
    event: string;
    prop: LiveDataProp;
  };
  percentPushInfo?: {
    id: string;
    event: string;
    prop: LiveDataProp;
  };
  [key: string]: any;
}
const PriceAndPercent = ({
  value,
  percent,
  valuePushInfo,
  percentPushInfo,
  ...rest
}: PriceAndPercentProp) => {
  const pushValue = useSymbolLiveData({
    event: valuePushInfo?.event as WebSocketEvents,
    id: valuePushInfo?.id,
    prop: valuePushInfo?.prop,
    initValue: value,
  });
  const pushPercent = useSymbolLiveData({
    event: percentPushInfo?.event as WebSocketEvents,
    id: percentPushInfo?.id,
    prop: percentPushInfo?.prop,
    initValue: percent,
  });
  return (
    <span
      className={mergeClass(styles.pricePercentCell, 'text-center')}
      {...rest}
    >
      <span className="ltr">
        <PushAnimation
          type="simple"
          value={pushValue}
          options={{ disableColor: true }}
        />
      </span>{' '}
      {!isNan(pushPercent) && (
        <PushAnimation
          type="percent"
          options={{ prefix: '(', suffix: '%)' }}
          value={pushPercent}
        />
      )}
    </span>
  );
};
export default PriceAndPercent;
