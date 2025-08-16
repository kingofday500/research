import { toPersianDate } from 'helpers/utils/date';
import nullValueChecker from 'helpers/utils/nullValueChecker';
import { mergeClass } from 'helpers/utils/string';
import { FurtherInfo } from 'modules/Fund/Shared/Models';
import LabelItem from 'modules/Shared/Components/LabelItem';
import ListMoreInfo from 'modules/Shared/Components/ListMoreInfo';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { ReactNode, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Spinner, Tab, Tabs } from 'react-kod';

import styles from '/public/styles/app/fund/shared/further-info.module.scss';
type Item = {
  label: ReactNode;
  info?: string;
  value: ReactNode;
  hidden?: boolean;
};
type Props = {
  data: FurtherInfo | undefined;
  loading?: boolean;
  moreInvestmentUnitInformation?: Item[];
  moreBasicInformation?: Item[];
  morePillarsFund?: Item[];
  hasMutualLeverage?: boolean;
  hasEtfLeverage?: boolean;
};

const FurtherInfoSection = ({
  data,
  loading,
  moreInvestmentUnitInformation,
  moreBasicInformation,
  morePillarsFund,
  hasMutualLeverage,
  hasEtfLeverage,
}: Props) => {
  const { t } = useTranslation();
  const { activeTab, onTabChange } = useTabsChangeQS(
    'furtherInfo',
    'investmentUnitsInfo'
  );
  const investmentUnitInformation = useMemo(
    () => [
      {
        label: hasMutualLeverage ? 'price' : 'issuedPrcie',
        hidden: !data?.purchaseNavPerShareVisible,
        value: (
          <ManageNumber data-e2e-id="issuedPrcie"
            className="green"
            type='number' value={data?.purchaseNavPerShare}
            option={{ prefix: t("baseCurrency") }}
          />
        ),
      },
      {
        label: 'cancellationPrice',
        hidden: !data?.sellNavPerShareVisible,
        value: (
          <ManageNumber
            data-e2e-id="cancellationPrice"
            value={data?.sellNavPerShare}
            className="red"
            type='number'
            option={{ prefix: t("baseCurrency") }} />
        ),
      },
      {
        label: 'statisticalPrice',
        hidden: !data?.statisticalNavPerShareVisible,
        value: (
          <ManageNumber
            data-e2e-id="statisticalPrice"
            value={data?.statisticalNavPerShare}
            type='number'
            option={{ prefix: t("baseCurrency") }} />
        ),
      },
      {
        label: 'sellNAVStatisticalNavDifferencePercentage',
        hidden: !data?.sellStatisticalNavDifferencePercentVisible,
        value: (
          <ManageNumber
            type='number'
            data-e2e-id="sellStatisticalNavDifference"
            value={data?.sellStatisticalNavDifferencePercent}
            redGreenColor
            option={{
              suffix: '%',
            }}
          />

        ),
      },
      {
        label: hasEtfLeverage
          ? 'ceilingOfPremiumUnits'
          : 'theCeilingOfFundUnits',
        info: 'totalNumberOfInvestmentUnitsTooltip',
        value: (
          <ManageNumber
            type='number'
            data-e2e-id="theCeilingOfFundUnits"
            value={data?.totalNumberOfInvestmentUnits}
            option={{
              prefix: t('unit'),
            }}
          />
        ),
      },
      {
        label: 'completedCapacity',
        info: 'completedPercentTooltip',
        value: (
          <ManageNumber
            type='number'
            data-e2e-id="completedPercent"
            value={data?.completedCapacityPercent}
            option={{
              suffix: '%',
            }}
          />
        ),
      },
      {
        label: 'updateDate',
        value: data?.assetDate ? toPersianDate(data?.assetDate) : '-',
        e2eId: 'updateDate',
      },
      ...(moreInvestmentUnitInformation ?? []),
    ],
    [data, moreInvestmentUnitInformation]
  );

  const basicInformation = useMemo(
    () => [
      {
        label: 'baseIndustry',
        hidden: !data?.baseIndustryVisible,
        value: nullValueChecker(data?.baseIndustry),
        e2eId: 'baseIndustry',
      },
      {
        label: 'baseAssets',
        hidden: !data?.baseCommodityNameVisible,
        value: nullValueChecker(data?.baseCommodityName),
        e2eId: 'baseAssets',
      },
      {
        label: 'baseIndex',
        hidden: !data?.indexNameVisible,
        value: nullValueChecker(data?.indexName),
        e2eId: 'baseIndex',
      },
      {
        label: 'lastProfitDate',
        hidden: !data?.lastProfitDateVisible,
        value: nullValueChecker(toPersianDate(data?.lastProfitDate || null)),
        e2eId: 'lastProfitDate',
      },
      {
        label: 'lastSharingAnnaulProfit',
        hidden: !data?.unitProfitYearlyVisible,
        value: (
          <ManageNumber
            type='number'
            data-e2e-id="lastSharingAnnaulProfit"
            value={data?.unitProfitYearly}
            option={{
              suffix: '%',
            }}
          />
        ),
      },
      {
        label: 'lastSharingProfitEffective',
        hidden: !data?.unitProfitEfficientVisible,
        value: (
          <ManageNumber
            type='number'
            data-e2e-id="lastSharingProfitEffective"
            value={data?.unitProfitEfficient}
            option={{
              suffix: '%',
            }}
          />
        ),
      },
      {
        label: 'unitProfit',
        hidden: !data?.unitProfitVisible,
        value: (
          <ManageNumber
            type='number'
            data-e2e-id="unitProfit"
            value={data?.unitProfit}
          />
        ),
      },
      {
        label: 'profitsContinuations',
        hidden: !data?.profitsContinuationsStatusVisible,
        value: (
          <span>
            {data?.profitsContinuationsStatus ? t('have') : t('dontHave')}
          </span>
        ),
        e2eId: 'profitsContinuations',
      },
      {
        label: 'remainingInvestmentCapacity',
        hidden: !data?.remainingInvestmentCapacityVisible,
        value: (
          <ManageNumber
            type='number'
            data-e2e-id="remainingInvestmentCapacity"
            value={data?.remainingInvestmentCapacity}
            option={{
              prefix: t('millionBaseCurrency')
            }}
          />
        ),
      },
      ...(moreBasicInformation ?? []),
    ],
    [data, moreBasicInformation]
  );

  const pillarsFund = useMemo(
    () => [
      {
        label: 'investmentManagers',
        value: nullValueChecker(data?.investmentManagers),
        e2eId: 'investmentManagers',
      },
      {
        label: 'fundTrustee',
        value: nullValueChecker(data?.trustee),
        e2eId: 'fundTrustee',
      },
      {
        label: 'auditor',
        value: nullValueChecker(data?.auditor),
        e2eId: 'auditor',
      },
      {
        label: 'marketTurnaround',
        hidden: !data?.marketingVisible,
        value: nullValueChecker(data?.marketing),
        e2eId: 'marketTurnaround',
      },
      {
        label: 'siteAddress',
        value: (
          <span>
            <a
              style={{ textDecoration: 'none' }}
              href={`${data?.webSite ? data.webSite : '#'}`}
              target="_blank"
            >
              {data?.webSite ? data?.webSite : '-'}
            </a>
          </span>
        ),
        e2eId: 'siteAddress',
      },
      ...(morePillarsFund ?? []),
    ],
    [data, morePillarsFund]
  );
  return (
    <Row gutter={[20, 20]} id="further-info" className={styles.wrapper}>
      <Col className="lg-24 w-100">
        <Card className={styles.card}>
          {data && !loading ? (
            <>

              <Tabs className='only-mobile' activeTab={activeTab} onChange={onTabChange}>
                <Tab
                  key="investmentUnitsInfo"
                  title={t('investmentUnitsInfo')}
                  tabKey="investmentUnitsInfo"
                >
                  <Col className={`xs-24 sm-24 xl-6`}>
                    <ListMoreInfo list={investmentUnitInformation} />
                  </Col>
                </Tab>
                {basicInformation.some((c) => !c.hidden) ? (
                  <Tab
                    key="basicInformation"
                    title={t('basicInformation')}
                    tabKey="basicInformation"
                  >
                    <Col className="xs-24  sm-24 xl-6">
                      <ListMoreInfo list={basicInformation} />
                    </Col>
                  </Tab>
                ) : null}

                <Tab key="fundPillars" title={t('fundPillars')} tabKey='fundPillars'>
                  <Col
                    className={`${styles.pillars_fund} xs-24 ${basicInformation.some((c) => !c.hidden) ? 'sm-24 xl-12' : 'sm-24 xl-18'}`}
                  >
                    <ListMoreInfo list={pillarsFund} />
                  </Col>
                </Tab>
              </Tabs>

              <Row gutter={[30, 30]} className="mt-2 only-desktop">
                <Col className={`xs-24 sm-24 xl-6`}>
                  <ListMoreInfo
                    title={
                      <LabelItem
                        label={t('investmentUnitsInfo')}
                        color={'var(--purple)'}
                      />
                    }
                    list={investmentUnitInformation}
                  />
                </Col>
                {basicInformation.some((c) => !c.hidden) ? (
                  <Col className="xs-24  sm-24 xl-6">
                    <ListMoreInfo
                      title={
                        <LabelItem
                          label={t('basicInformation')}
                          color={'var(--turquise)'}
                        />
                      }
                      list={basicInformation}
                    />
                  </Col>
                ) : null}
                <Col
                  className={`${styles.pillars_fund} xs-24 ${basicInformation.some((c) => !c.hidden) ? 'sm-24 xl-12' : 'sm-24 xl-18'}`}
                >
                  <ListMoreInfo
                    title={
                      <LabelItem
                        label={t('fundPillars')}
                        color={'var(--orange)'}
                      />
                    }
                    list={pillarsFund}
                  />
                </Col>
              </Row>

            </>
          ) : (
            <div className={mergeClass('center', styles.wrapper_loading)}>
              <Spinner />
            </div>
          )}
        </Card>
      </Col>
    </Row>
  );
};
export default FurtherInfoSection;
