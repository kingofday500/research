import { LiveDataProp } from 'modules/Shared/Models';
import CellWrapper from './CellWrapper';
import PushAnimation from '../../PushAnimation';
import useSymbolLiveData from 'modules/Shared/Hooks/useSymbolLiveData';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';

interface IMoneyProps {
  value: any;
  pushInfo?: {
    id: string;
    event: string;
    prop: LiveDataProp;
  };
  unit?: string | null;
  [key: string]: any;
}
const Money = ({ value, unit, pushInfo, ...rest }: IMoneyProps) => {
  const pushValue = useSymbolLiveData({
    event: pushInfo?.event as (WebSocketEvents | undefined),
    id: pushInfo?.id,
    prop: pushInfo?.prop,
    initValue: value,
  });
  return (
    <CellWrapper dir={'ltr'} alignment="right" {...rest}>
      <PushAnimation
        type="bigNum"
        options={{
          hasShadowOnChange: false,
          prefixTooltip: unit??undefined,
        }}
        value={pushValue}
      />
    </CellWrapper>
  );
};
export default Money;
