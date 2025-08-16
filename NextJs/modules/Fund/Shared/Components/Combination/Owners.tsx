import PieChartBySideBarLegend from 'modules/Shared/Components/Charts/PieChartBySideBarLegend';
import { Col, Row } from 'react-kod';
import { KeyValue } from '../../Models';
type DataType = {
  lastStockHoldersAsKeyValue?: KeyValue[];
  individualCorporationAsKeyValue?: KeyValue[];
  premiumOwnersAsKeyValue: KeyValue[] | undefined;
};
const Owners = ({
  data,
  isETF,
}: {
  data: DataType;
  isETF?: boolean;
}) => {
  return (
    <div className="owners">
      <Row gutter={[30, 30]}>
        <Col className="xs-24 sm-12">
          <PieChartBySideBarLegend
            id={
              isETF
                ? 'shareHoldersAboveOnePercent'
                : 'ownershipRatioOfRealLegalInvestors'
            }
            height={220}
            data={
              isETF
                ? data?.lastStockHoldersAsKeyValue
                : data?.individualCorporationAsKeyValue
            }
            title={
              isETF
                ? 'shareHoldersAboveOnePercent'
                : 'ownershipRatioOfRealLegalInvestors'
            }
          />
        </Col>
        <Col className="xs-24 sm-12">
          <PieChartBySideBarLegend
            height={220}
            data={data?.premiumOwnersAsKeyValue}
            // title={isLeverage ?() =>  `${t("premiumOwners")} ${t("type")} 1`: "premiumOwners"}
            title={'premiumOwners'}
            id={'premiumOwners'}
          />
        </Col>
      </Row>
    </div>
  );
};
export default Owners;
