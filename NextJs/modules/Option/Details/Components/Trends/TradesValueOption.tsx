import TradesValueBasic from 'modules/Shared/Components/Charts/TradesValueBasic';
import useTradeValueOption from '../../Hooks/useTradeValueOption';

const TradesValueOption = ({ tabKey ,instrumentIsin}: { tabKey: string,instrumentIsin:string }) => {
    const [loading, data] = useTradeValueOption(instrumentIsin);
    return (
        <TradesValueBasic data={data} loading={loading} tabKey={tabKey} />
    )
}

export default TradesValueOption