import { LiveDataProp } from 'modules/Shared/Models';
import CellWrapper from './CellWrapper';
import PushAnimation from '../../PushAnimation';
import useSymbolLiveData from 'modules/Shared/Hooks/useSymbolLiveData';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';

interface IMoneyProps {
  value: any;
  pushInfo: {
    id: string;
    event: string;
    prop: LiveDataProp;
  };
}
const Bignumber = (props: IMoneyProps) => {
  const pushValue = useSymbolLiveData({
    event: props.pushInfo?.event as WebSocketEvents,
    id: props.pushInfo?.id,
    prop: props.pushInfo?.prop,
    initValue: props.value,
  });
  return (
    <CellWrapper dir={'ltr'} alignment="right">
      <PushAnimation
        type="simple"
        options={{
          disableColor: true,
          hasShadowOnChange: false,
          suffix: '',
        }}
        value={pushValue}
      />
    </CellWrapper>
  );
};
export default Bignumber;
