import { Card, Col, Row, Tab, Tabs } from 'react-kod';
import BaseInfoColumn from './BaseInfoColumn';
import AverageValueColumn from './AverageValueColumn';
import FinancialratiosColumn from './FinancialratiosColumn';
import AverageVolumeColumn from './AverageVolumeColumn';
import styles from 'public/styles/app/stock/details/index.module.scss';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useTranslation } from 'react-i18next';
import ProfitMarginColumn from 'modules/Stock/Details/Components/Stock/FurtherInfo/ProfitMarginColumn';
import { mergeClass } from 'helpers/utils/string';
const FurtherInfoDetails = () => {
  const { t } = useTranslation();
  const { activeTab, onTabChange } = useTabsChangeQS(
    'furtherInfo',
    'basicInformation'
  );
  return (
    <Col className="lg-24 w-100">
      <Card>
        <Tabs
          className="only-mobile"
          activeTab={activeTab}
          onChange={onTabChange}
        >
          <Tab
            key="basicInformation"
            title={t('basicInformation')}
            tabKey="basicInformation"
          >
            <BaseInfoColumn />
          </Tab>

          <Tab
            key="profitMargin"
            title={t('profitMargin')}
            tabKey="profitMargin"
          >
            <ProfitMarginColumn />
          </Tab>
          <Tab
            key="financialRatio"
            title={t('financialRatio')}
            tabKey="financialRatio"
          >
            <FinancialratiosColumn />
          </Tab>

          <Tab
            key="volumeAverage"
            title={t('volumeAverage')}
            tabKey="volumeAverage"
          >
            <AverageVolumeColumn />
          </Tab>
          <Tab
            key="valueAverage"
            title={t('valueAverage')}
            tabKey="valueAverage"
          >
            <AverageValueColumn />
          </Tab>
        </Tabs>
        <div className={mergeClass('only-desktop', styles.furtherInfo)}>
          <Col className={styles.infoContainer}>
            <BaseInfoColumn />
          </Col>
          <Col className={styles.infoContainer}>
            <ProfitMarginColumn />
          </Col>
          <Col className={styles.infoContainer}>
            <FinancialratiosColumn />
          </Col>
          <Col className={styles.infoContainer}>
            <AverageVolumeColumn />
          </Col>
          <Col className={styles.infoContainer}>
            <AverageValueColumn />
          </Col>
        </div>
      </Card>
    </Col>
  );
};

export default FurtherInfoDetails;
