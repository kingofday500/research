import isNan from 'helpers/utils/isNan';
import PushAnimation from 'modules/Shared/Components/PushAnimation';
import useSymbolLiveData from 'modules/Shared/Hooks/useSymbolLiveData';
import { LiveDataProp } from 'modules/Shared/Models';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/cells/live-percent-price-progressbar.module.scss';
import { useMemo } from 'react';
import { Progress } from 'react-kod';
import { mergeClass } from 'helpers/utils/string';
interface ILivePercentPriceProgressbar {
  id?: string;
  className?: string;
  value: any;
  percent?: number | null;
  lowerRange?: number | null;
  higherRange?: number | null;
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
const LivePercentPriceProgressbar = ({
  id,
  className,
  value,
  percent,
  lowerRange,
  higherRange,
  valuePushInfo,
  percentPushInfo,
  ...rest
}: ILivePercentPriceProgressbar) => {
  const pushValue = useSymbolLiveData({
    event: valuePushInfo?.event as WebSocketEvents,
    id: valuePushInfo?.id,
    prop: valuePushInfo?.prop,
    initValue: value,
  });
  const pushPercent = percentPushInfo
    ? useSymbolLiveData({
        event: percentPushInfo.event as WebSocketEvents,
        id: percentPushInfo.id,
        prop: percentPushInfo.prop,
        initValue: percent,
      })
    : percent;
  let v = Math.abs(pushPercent ?? 0);
  let max = useMemo(() => {
    if (
      typeof lowerRange === 'undefined' ||
      lowerRange === null ||
      typeof higherRange === 'undefined' ||
      higherRange === null
    )
      return null;
    return Math.abs(pushPercent < 0 ? lowerRange : higherRange);
  }, [pushPercent]);
  // Math.abs(totalPercent ?? 100);
  return (
    <span
      className={mergeClass(
        styles.progressCell,
        'text-center',
        [
          typeof pushPercent !== 'undefined' && pushPercent !== null,
          pushPercent === 0 ? '' : pushPercent! > 0 ? styles.green : styles.red,
        ],
        className
      )}
      id={id}
      {...rest}
    >
      <div className={styles.values}>
        <span className="ltr">
          <PushAnimation
            type="simple"
            value={pushValue}
            options={{ disableColor: true }}
          />
        </span>
        {!isNan(percent) && (
          <PushAnimation type="percent" value={pushPercent} />
        )}
      </div>
      {value !== null && max !== null && <Progress max={max} value={v} />}
    </span>
  );
};
export default LivePercentPriceProgressbar;
