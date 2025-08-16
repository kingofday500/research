import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/shared/progress-pushCell.module.scss';
import { Progress } from 'react-kod';
import useSymbolLiveData from '../Hooks/useSymbolLiveData';
import { LiveDataProp } from '../Models';

type ProgressPushType = {
  event: WebSocketEvents;
  max: number;
  id: string;
  initValue: number | null;
  prop: LiveDataProp;
};

const ProgressPushCell = ({
  max,
  initValue,
  event,
  id,
  prop,
}: ProgressPushType) => {
  const pushPercent = useSymbolLiveData({
    event,
    id,
    prop,
    initValue,
  });

  const value = Math.abs(pushPercent ?? 0);

  return (
    <div className={styles['progress-cell']}>
      <div
        className={`wrapper_progress ${pushPercent ? (pushPercent > 0 ? 'green' : pushPercent == 0 ? '' : 'red') : ''}`}
      >
        <Progress max={max} value={value} />
      </div>
    </div>
  );
};
export default ProgressPushCell;
