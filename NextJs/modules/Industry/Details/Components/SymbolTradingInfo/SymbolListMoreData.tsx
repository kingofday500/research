import infoDescription from 'config/api/realData/tooltipInfo.json';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import { useContext } from 'react';
import { Col, Row } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';

const SymbolListMoreData = () => {
  const { symbolTradingInfo } = useContext(IndustryDetailsContext) ?? {};

  const firstCol = [
    {
      label: 'marketValue',
      value: (
        <ManageNumber
          type='bigNum'
          value={symbolTradingInfo?.marketCapital}

        />
      ),
    },
    {
      label: 'ownershipChange',
      info: `${infoDescription.transferOfOwnership}`,
      value: (
        <ManageNumber
          type='number'
          value={symbolTradingInfo?.ownershipChangePercentage}
          option={{
            suffix: '%',

          }}
        />
      ),
    },
  ];
  const secondCol = [
    {
      label: 'realInFlowAndOutFlowNet',
      value: (
        <ManageNumber
          type='bigNum'
          value={symbolTradingInfo?.maximumCashFlow!}

        />
      ),
    },
    {
      label: 'realPurchasePerCapita',
      value: (
        <ManageNumber
          type='bigNum'
          value={symbolTradingInfo?.individualBuyPerCapita!}

        />
      ),
    },
    {
      label: 'realBuyPower',

      value: (
        <ManageNumber
          type='number'
          value={symbolTradingInfo?.customerPowerByFormula}

        />
      ),
    },
  ];
  return (
    <Row gutter={[20, 20]}>
      <Col className="xs-24 sm-12 xl-12">
        <ListMoreInfo list={firstCol} />
      </Col>
      <Col className="xs-24 sm-12 xl-12">
        <ListMoreInfo list={secondCol} />
      </Col>
    </Row>
  );
};
export default SymbolListMoreData;
