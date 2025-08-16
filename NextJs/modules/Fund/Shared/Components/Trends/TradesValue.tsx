import TradesValueBasic from 'modules/Shared/Components/Charts/TradesValueBasic';
import useTradeValue from '../../Hooks/useTradeValue';

const TradesValue = ({ tabKey,nationalCode }: { tabKey: string,nationalCode:string }) => {
    const [loading, data] = useTradeValue(nationalCode);
    return (
        <TradesValueBasic data={data} loading={loading} tabKey={tabKey} />
    )
}

export default TradesValue