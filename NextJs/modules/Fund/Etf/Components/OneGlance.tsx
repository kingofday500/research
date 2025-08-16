import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToTechnicalAnalysis } from 'config/routes';
import {
  convertFromUnixToDateTime,
  convertTimeToDate,
} from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import useEtfOverviewData from 'modules/Fund/Shared/Hooks/useEtfOverviewData';
import AreaChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/AreaChartPositiveAndNegativeValue';
import BarChartWithLables from 'modules/Shared/Components/Charts/BarChartWithLables';
import CandleAndAreaCharts from 'modules/Shared/Components/Charts/CandleAndAreaCharts';
import LineChartWithMinMaxPlotlines from 'modules/Shared/Components/Charts/LineChartWithMinMaxPlotlines';
import GrayBox from 'modules/Shared/Components/GrayBox';
import InfoIcon from 'modules/Shared/Components/Icons/InfoIcon';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import More from 'modules/Shared/Components/More';
import styles from 'public/styles/app/shared/oneGlance.module.scss';
import { useTranslation } from 'react-i18next';

import { Col, Row, Tooltip } from 'react-kod';
const OneGlance = ({
  nationalCode,
  handlerNavigateBetweenTab,
}: {
  handlerNavigateBetweenTab: (viewTab: string, trendTab?: string) => void;
  nationalCode: string;
}) => {
  const { t } = useTranslation();

  const { data, loading } = useEtfOverviewData(nationalCode);

  const currentDate = new Date();
  const LineChartData = data?.cashFlow?.map((x) => {
    const [time, priceStr] = x.split('|');
    return {
      value: parseInt(priceStr, 10),
      date: convertTimeToDate(time, currentDate),
    };
  });
  const positiveAndNegativeValueChartData = data?.monthlyBubbleTrend?.map(
    (item) => {
      return {
        date: convertFromUnixToDateTime(item[0]),
        y: item[1],
      };
    }
  );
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
          {' '}
          <More
            href={navigateToTechnicalAnalysis(data?.instrumentIsin!)}
            className={styles['title-link']}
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
        </Col>  <Col
          className={mergeClass(
            styles['section-content'],
            'xs-24 sm-24 lg-10 order-sm-3'
          )}
        >
          {' '}
          <More
            onClick={() => handlerNavigateBetweenTab('function')}
            className={styles['title-link']}
            children={<h2 className={styles['title']}>{t('monthlyReturn')}</h2>}
            iconSize={20}
          />
          <BarChartWithLables
            isin={data?.instrumentIsin}
            seriesData={[
              // {
              //   title: 'sameType',
              //   value: data?.hamnoReturn1Month,
              //   color: 'var(--orange)',
              // },
              {
                title: 'index',
                value: data?.indexReturn1Month,
                color: 'var(--orange)',
              },
              {
                title: 'NAV',
                value: data?.fundReturn1Month,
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
          {' '}
          <More
            onClick={() =>
              handlerNavigateBetweenTab('trends', 'real-cashflow-trend')
            }
            className={styles['title-link']}

            iconSize={20}
          >
            <h2 className={styles['title']}>{t('realCashFlow')}</h2>

            <Tooltip title={infoDescription.netInOutCashFlowWithoutTotal}>
              <InfoIcon size={14} />
            </Tooltip>
          </More>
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
        >     <More
            onClick={() =>
              handlerNavigateBetweenTab(
                'trends',
                'bubble-price-trend'
              )
            }
            className={styles['title-link']}
            children={
              <h2 className={styles['title']}>
                {t('lastMonthsFinalBubbleTrend')}
              </h2>
            }
            iconSize={20}
          />
          <AreaChartPositiveAndNegativeValue
            id={'area-closing-bubble'}
            chartData={positiveAndNegativeValueChartData ?? []}
            showOnlyFirstAndLastXLabel={false}
            xAxisLabelFormat="MM:DD"
            loading={loading}
          />
          <GrayBox>
            <span>{t('finalbubble')}</span>
            <ManageNumber
              type='number'
              value={
                positiveAndNegativeValueChartData?.[
                  positiveAndNegativeValueChartData.length - 1
                ]?.y
              }
              option={{
                suffix: '%',
              }}
            />
          </GrayBox></Col>
      </Row>
    </>
  );
};
export default OneGlance;
