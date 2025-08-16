import useSymbolLiveData from 'modules/Shared/Hooks/useSymbolLiveData';
import { LiveDataProp, OptionsPushAnimation } from 'modules/Shared/Models';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import PushAnimation, { PushAnimationProps } from './PushAnimation';
//import SymbolLiveDataSelectorFamily from "../State/SymbolLiveDataSelectorFamily";
type LiveDataValueType = {
  event: WebSocketEvents;
  id: string;
  value: number | null;
  prop: LiveDataProp;
  style?: React.CSSProperties;
} & PushAnimationProps & { loadWithColor?: boolean };

const LiveDataValue = ({
  event,
  id,
  type = 'simple',
  prop,
  value,
  options,
  ...rest
}: LiveDataValueType) => {
  const newPrice = useSymbolLiveData({
    event,
    id,
    prop,
    initValue: value,
  });

  return (
    <PushAnimation
      type={type}
      options={options}
      {...rest}
      value={newPrice ?? value}
    />
  );
};
export default LiveDataValue;
