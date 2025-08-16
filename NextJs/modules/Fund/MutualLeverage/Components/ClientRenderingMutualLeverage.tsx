import infoDescription from 'config/api/realData/tooltipInfo.json';
import ParentTrendCharts from 'modules/Fund/EtfLeverage/Components/ParentTrendCharts';
import context from 'modules/Fund/MutualLeverage/Context';
import Combination from 'modules/Fund/Shared/Components/Combination';
import FurtherInfoSection from 'modules/Fund/Shared/Components/FurtherInfoSection';
import IntroductionLeverage from 'modules/Fund/Shared/Components/IntroductionLeverage/IntroductionLeverage';
import useClientRenderingMutualLeverage from 'modules/Fund/Shared/Hooks/useClientRenderingMutualLeverage';
import { ParentTrends } from 'modules/Fund/Shared/Models';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/fund/details/index.module.scss';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Tab, Tabs } from 'react-kod';

const ClientRenderingMutualLeverage = ({
  parentTrends,
}: {
  parentTrends: ParentTrends;
}) => {
  const { t } = useTranslation();
  const { nationalCode } = useContext(context) ?? {};
  const { refTargetElement, data, loading } =
    useClientRenderingMutualLeverage(nationalCode);

  const moreBasicInformation = useMemo(
    () => [
      {
        label: 'minimumRetentionPeriod',
        value: (
          <ManageNumber
            type='number'
            value={data?.furtherInfo?.minimumProfitPeriod}
            option={{
              prefix: t('day'),
            }}
          />
        ),
      },
      {
        label: 'normalUnitProfitMargin',
        info: infoDescription.leverage.normalUnitProfitMargin,
        value:
          data?.furtherInfo?.maximumProfitPercent ||
            data?.furtherInfo?.minimumProfitPercent ? (
            <div className={styles['effectiveProfit_number']}>
              <ManageNumber
                type='number'
                value={data?.furtherInfo?.minimumProfitPercent}
                option={{
                  // disableConversion: true,
                  // disablePrefix: true,
                  // inheritColor: true,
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
              {t('yearly')}
            </div>
          ) : (
            '-'
          ),
      },
    ],
    [data?.furtherInfo]
  );
  return (
    <Col className="xs-24 sm-24 lg-24">
      <div ref={refTargetElement}>
        <Row gutter={[0, 20]}>
          <Col className="xs-24 sm-24 lg-24">
            <FurtherInfoSection
              data={data?.furtherInfo}
              moreBasicInformation={moreBasicInformation}
              hasMutualLeverage
            />
          </Col>
          <Col className="xs-24 sm-24 lg-24">
            <Combination data={data?.combination} />
          </Col>
          <Col className="xs-24 sm-24 lg-24">
            <Col className="xs-24 sm-24 lg-24">
              <Card id="leverageSection">
                <Tabs className="custom-tabs" id="main-charts">
                  <Tab
                    title={t('leverage')}
                    key="one-glance"
                    tabKey="one-glance"
                  >
                    <IntroductionLeverage data={data?.leverageInfo} />
                  </Tab>
                  <Tab title={t('trends')} key="operation" tabKey="operation">
                    <ParentTrendCharts {...parentTrends} />
                  </Tab>
                </Tabs>
              </Card>
            </Col>
          </Col>
        </Row>
      </div>
    </Col>
  );
};

export default ClientRenderingMutualLeverage;
