import infoDescription from 'config/api/realData/tooltipInfo.json';
import { mergeClass } from 'helpers/utils/string';
import Combination from 'modules/Fund/Shared/Components/Combination';
import FurtherInfoSection from 'modules/Fund/Shared/Components/FurtherInfoSection';
import IntroductionLeverage from 'modules/Fund/Shared/Components/IntroductionLeverage/IntroductionLeverage';
import useClientRenderingEtfLeverage from 'modules/Fund/Shared/Hooks/useClientRenderingEtfLeverage';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/fund/details/index.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Tab, Tabs } from 'react-kod';
import context from '../Context';
import ParentTrendCharts from './ParentTrendCharts';

const ClientRenderingEtfLeverage = () => {
  const { t } = useTranslation();
  const { nationalCode, parentTrends } = useContext(context) ?? {};
  const { refTargetElement, data, loading } =
    useClientRenderingEtfLeverage(nationalCode);

  const moreBasicInformation = [
    {
      label: 'normalUnitProfitMargin',
      info: infoDescription.leverage.normalUnitProfitMargin,
      e2eId: 'normalUnitProfitMargin',
      value:
        data?.furtherInfo?.maximumProfitPercent ||
          data?.furtherInfo?.minimumProfitPercent ? (
          <div className="effectiveProfit_number">
            <ManageNumber
              type='number'
              value={data?.furtherInfo?.minimumProfitPercent}
              option={{
                suffix: '%',
              }}
            />
            {t('till')}
            <ManageNumber
              type='number'
              value={data?.furtherInfo?.maximumProfitPercent}
              option={{
                suffix: '%',
              }}
            />

            <span>{t('yearly')}</span>
          </div>
        ) : (
          '-'
        ),
    },
    {
      label: `${t('leverageFactor')} X ${t('stockWeight')}`,
      value: (
        <ManageNumber
          type='number'
          data-e2e-id="leverageFactorXstockWeight"
          value={
            data?.furtherInfo
              ?.leverageRatioMultipliedByAssetStructureStockPercent
          }
        />
      ),
    },
    {
      label: 'leverageFactor',
      info: infoDescription.leverage.leverageFactor,
      value: (
        <ManageNumber
          type='number'
          data-e2e-id="leverageFactor"
          value={data?.furtherInfo?.leverageRatio}
        />
      ),
    },
  ];

  return (
    <Col className="xs-24 sm-24 lg-24">
      <div ref={refTargetElement}>
        <Row gutter={[0, 20]}>
          <Col className="xs-24 sm-24 lg-24">
            <FurtherInfoSection
              hasEtfLeverage={true}
              data={data?.furtherInfo}
              moreBasicInformation={moreBasicInformation}
              loading={loading}
            />{' '}
          </Col>
          <Col
            className={mergeClass(
              'xs-24 sm-24 lg-24',
              styles.combinationWrapper
            )}
          >
            <Combination data={data?.combination} isETF loading={loading} />
          </Col>
          <Col
            className={mergeClass(
              'xs-24 sm-24 lg-24',
              styles.leverageSectionWrapper
            )}
          >
            <Card id="leverageSection">
              <Tabs className="custom-tabs" id="main-charts">
                <Tab title={t('leverage')} key="one-glance" tabKey="one-glance">
                  <IntroductionLeverage
                    isEtf
                    data={data?.leverageInfo}
                    loading={loading}
                  />
                </Tab>
                <Tab title={t('trends')} key="operation" tabKey="operation">
                  <ParentTrendCharts
                    activityStartDate={parentTrends?.activityStartDate}
                    lastTrendDate={parentTrends?.lastTrendDate}
                  />
                </Tab>
              </Tabs>
            </Card>
          </Col>
        </Row>
      </div>
    </Col>
  );
};

export default ClientRenderingEtfLeverage;
