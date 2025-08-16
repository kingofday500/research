import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToTechnicalAnalysis } from 'config/routes';
import { convertTimeToDate } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import BarChartWithLables from 'modules/Shared/Components/Charts/BarChartWithLables';
import CandleAndAreaCharts from 'modules/Shared/Components/Charts/CandleAndAreaCharts';
import LineChartWithMinMaxPlotlines from 'modules/Shared/Components/Charts/LineChartWithMinMaxPlotlines';
import GaugeState from 'modules/Shared/Components/GaugeState';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import More from 'modules/Shared/Components/More';
import context from 'modules/Stock/Details/Context';
import useStockOverviewData from 'modules/Stock/Details/Hooks/useStockOverviewData';
import styles from 'public/styles/app/stock/details/one-glance.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row, Tooltip } from 'react-kod';


const OneGlance = ({ onTabChange }: { onTabChange: (tab: string) => void }) => {
  const { instrumentIsin } = useContext(context) ?? {};
  const { t } = useTranslation();
  const currentDate = new Date();
  const { data, loading } = useStockOverviewData(instrumentIsin!);

  let LineChartData = (data?.cashFlow ?? []).map((x) => {
    const [time, priceStr] = x.split('|');
    return {
      value: parseInt(priceStr, 10),
      date: convertTimeToDate(time, currentDate),
    };
  });
  return (
    <>
      <Row
        gutter={[64, 30]}
        id="one_glance"
        className={mergeClass(styles['one_glance'], styles.section)}
      >
        <Col
          className={mergeClass(
            styles['section-content'],
            'xs-24 sm-24 lg-10 order-sm-1'
          )}
        >
          <More
            className={styles['title-link']}
            href={navigateToTechnicalAnalysis(data?.instrumentIsin!)}
            children={<h2 className={styles['title']}>{t('todayPrice')}</h2>}
            iconSize={20}
          />
          <CandleAndAreaCharts
            loading={loading}
            closingPrice={data?.closingPriceYesterday}
            todayLastPrice={data?.todayLastPrice ?? []}
            highestPrice={data?.highestPrice}
            lowestPrice={data?.lowestPrice}
          />
        </Col>
        <Col
          className={mergeClass(
            styles['section-content'],
            'xs-24 sm-24 lg-10 order-sm-3'
          )}
        >
          <More
            className={styles['title-link']}
            onClick={() => onTabChange('returns')}
            children={<h2 className={styles['title']}>{t('monthlyReturn')}</h2>}
            iconSize={20}
          />
          <BarChartWithLables
            isin={data?.instrumentIsin}
            seriesData={[
              {
                title: 'otc',
                value: data?.faraBourseReturn1Month,
                color: 'var(--blue)',
              },
              {
                title: 'bourse',
                value: data?.bourseReturn1Month,
                color: 'var(--orange)',
              },
              {
                title: 'industry',
                value: data?.industryReturn1Month,
                color: 'var(--turquise)',
              },
              {
                title: 'symbol',
                value: data?.instrumentReturn1Month,
                color: 'var(--purple)',
              },
            ]}
          />
        </Col>
        <Col
          className={mergeClass(
            styles['section-content'],
            'xs-24 sm-24 lg-10 order-sm-2'
          )}
        >
          <div className={styles['no-click-title']}>
            <h2 className={styles['no-click-title']}>{t('realCashFlow')}</h2>

            <Tooltip title={infoDescription.netInOutCashFlowWithoutTotal}>
              <InfoIcon size={14} />
            </Tooltip>

            <ChevronLeftIcon size={20} />
          </div>
          <LineChartWithMinMaxPlotlines
            seriesData={LineChartData!}
            isin={data?.instrumentIsin}
            label="netFlow"
          />
        </Col>
        <Col
          className={mergeClass(
            styles['section-content'],
            'xs-24 sm-24 lg-10 order-sm-4'
          )}
        >
          <More
            className={styles['title-link']}
            onClick={() => onTabChange('technical')}
            children={
              <h2 className={styles['title']}>{t('todayTechnicalState')}</h2>
            }
            iconSize={20}
          />
          <GaugeState
            id="today-tech-state"
            height={170}
            value={data?.todayTechnicalState?.value}
            buyValue={data?.todayTechnicalState?.buyValue}
            sellValue={data?.todayTechnicalState?.sellValue}
            neutralValue={data?.todayTechnicalState?.neutralValue}
            action={data?.todayTechnicalState?.action}
            gaugeMargin={15}
          />
        </Col>
      </Row>
    </>
  );
};
export default OneGlance;
