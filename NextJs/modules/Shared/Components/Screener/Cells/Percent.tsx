import useSymbolLiveData from 'modules/Shared/Hooks/useSymbolLiveData';
import { LiveDataProp } from 'modules/Shared/Models';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import PushAnimation from '../../PushAnimation';
import CellWrapper from './CellWrapper';
interface IPercent {
  value: number | null;
  valuePushInfo?: {
    id: string;
    event: string;
    prop: LiveDataProp;
  };
  [key: string]: any;
}
const Percent = ({ value, valuePushInfo, ...rest }: IPercent) => {
  const pushValue = useSymbolLiveData({
    event: valuePushInfo?.event as (WebSocketEvents | undefined),
    id: valuePushInfo?.id,
    prop: valuePushInfo?.prop,
    initValue: value,
  });
  return (
    <CellWrapper dir={'ltr'} alignment="right" {...rest}>
      <PushAnimation
        type="percent"
        // options={{
        //   suffix: '%',
        //   visitableShadowAnimation: false,
        //   applyColorFirstRender: true,
        // }}
        value={pushValue as number | null | undefined}
      />
    </CellWrapper>
  );
};
export default Percent;
