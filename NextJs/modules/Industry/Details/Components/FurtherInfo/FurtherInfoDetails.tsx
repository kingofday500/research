import { Card, Col, Row, Tab, Tabs } from 'react-kod';
import ListFirstRow from './ListFirstColumn';
import ListSecondRow from './ListSecondColumn';
import ListThirdRow from './ListThirdColumn';

import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useTranslation } from 'react-i18next';
const FurtherInfoDetails = () => {
  const { t } = useTranslation();
  const { activeTab, onTabChange } = useTabsChangeQS(
    'furtherInfo',
    'financialRatio'
  );
  return (
    <Col className="lg-24 w-100">
      <Card>
          <Tabs className='only-mobile' activeTab={activeTab} onChange={onTabChange}>
            <Tab
              key="financialRatio"
              title={t('financialRatio')}
              tabKey="financialRatio"
            >
              <ListFirstRow />
            </Tab>

            <Tab
              key="profitMargin"
              title={t('profitMargin')}
              tabKey="profitMargin"
            >
              <ListSecondRow />
            </Tab>

            <Tab
              key="valueAverage"
              title={t('valueAverage')}
              tabKey="valueAverage"
            >
              <ListThirdRow />
            </Tab>
          </Tabs>
          <Row gutter={[30, 30]} className="mt-2 only-desktop">
            <Col className="xs-24 sm-24 lg-12 xl-12">
              <ListFirstRow />
            </Col>
            <Col className="xs-24 sm-24 lg-12 xl-6">
              <ListSecondRow />
            </Col>
            <Col className="xs-24 sm-24 lg-12 xl-6">
              <ListThirdRow />
            </Col>
          </Row>
      </Card>
    </Col>
  );
};

export default FurtherInfoDetails;
