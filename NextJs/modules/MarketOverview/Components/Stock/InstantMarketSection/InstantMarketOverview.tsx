import IndexAreaSplineCharts from 'modules/Shared/Components/IndexAreaSplineCharts';
import TodayInfo from 'modules/Shared/Components/TodayInfo';
import { Market } from 'modules/Shared/Models/IndexAreaSplineCharts';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Tab, Tabs } from 'react-kod';
import { ctxStocks } from '../../../Context';
import EffectsOnIndexDesktop from './IndexImpact';
import Title from 'modules/Shared/Components/Title';

const InstantMarketOverview = () => {
  const { t } = useTranslation();
  const ctx = useContext(ctxStocks);
  return (
    <Row gutter={40}>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-8">
        <Card
          title={<Title as="span" children="bourse" />}
          id="bource-index-today-overview"
        >
          <div className={styles.wrapperChartTodayInfo}>
            <IndexAreaSplineCharts
              market={Market.bource}
              data={ctx?.bourseIndex ?? {}}
            />
            <TodayInfo market="stock" data={ctx?.bourseIndex ?? {}} />
          </div>
        </Card>
      </Col>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-8">
        <Card>
          <Tabs defaultActiveTab="equalWeightIndex">
            <Tab key="equalWeightIndex" title={t('equalWeightIndex')} tabKey='equalWeightIndex'>
              <div className={styles.wrapperChartTodayInfo}>
                <IndexAreaSplineCharts
                  market={Market.equalWeightIndex}
                  data={ctx?.hamVaznIndex ?? {}}
                />
                <TodayInfo
                  market="equalWeightIndex"
                  data={ctx?.hamVaznIndex ?? {}}
                />
              </div>
            </Tab>
            <Tab key="otc" title={t('otc')} tabKey='otc'>
              <div className={styles.wrapperChartTodayInfo}>
                <IndexAreaSplineCharts
                  market={Market.otc}
                  data={ctx?.faraBourseIndex ?? {}}
                />
                <TodayInfo market="otc" data={ctx?.faraBourseIndex ?? {}} />
              </div>
            </Tab>
          </Tabs>
        </Card>
      </Col>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-8">
        <EffectsOnIndexDesktop />
      </Col>
    </Row>
  );
};

export default InstantMarketOverview;
