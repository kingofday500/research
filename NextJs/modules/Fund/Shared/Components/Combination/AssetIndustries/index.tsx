import PieChartBySideBarLegend from 'modules/Shared/Components/Charts/PieChartBySideBarLegend';
import { Col, Row } from 'react-kod';
import IndustriesShareChart from './IndustriesShareChart';
import { KeyValue } from 'modules/Fund/Shared/Models';

const AssetIndustries = ({
  data,
}: {
  data: {
    allAssetsListAsKeyValue: KeyValue[] | undefined;
    industryStructure5MostAsKeyValue: KeyValue[] | undefined;
  };
}) => {
  return (
    <div id="asset-industries">
      <Row gutter={[20, 20]}>
        <Col className="xs-24 sm-12">
          <PieChartBySideBarLegend
            height={240}
            data={data?.allAssetsListAsKeyValue}
            title="combinationOfFundAssetsChart"
            id="combinationOfFundAssetsChart"
          />
        </Col>
        <Col className="xs-24 sm-12">
          <IndustriesShareChart
            data={data?.industryStructure5MostAsKeyValue}
          />
        </Col>
      </Row>
    </div>
  );
};
export default AssetIndustries;
