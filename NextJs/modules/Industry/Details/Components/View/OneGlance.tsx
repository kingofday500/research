import { navigateToTechnicalAnalysis } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import BarChartWithLables from 'modules/Shared/Components/Charts/BarChartWithLables';
import LineChartWithMinMaxPlotlines from 'modules/Shared/Components/Charts/LineChartWithMinMaxPlotlines';
import GaugeState from 'modules/Shared/Components/GaugeState';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import More from 'modules/Shared/Components/More';
import styles from 'public/styles/app/industry/details/one-glance.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';
import IndustryIndex from './IndustryIndex';

const OneGlance = ({ onTabChange }: { onTabChange: (tab: string) => void }) => {
  const { t } = useTranslation();
  const { overView, isin } = useContext(IndustryDetailsContext) ?? {};
  let LineChartData = overView?.cashFlow.map((x) => {
    const [time, priceStr] = x.split('|');
    return {
      value: parseInt(priceStr, 10),
      date: new Date(time).getTime(),
    };
  });
  return (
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
          href={navigateToTechnicalAnalysis(overView?.isin!)}
          className={styles['title-link']}
          children={<h2 className={styles['title']}>{t('industryIndex')}</h2>}
          iconSize={20}
        />
        <IndustryIndex
          closingPrice={overView?.closingPriceYesterday}
          todayLastPrice={overView?.todayLastPrice ?? []}
          highestPrice={overView?.highestPrice}
          lowestPrice={overView?.lowestPrice}
        />
      </Col>
      <Col
        className={mergeClass(
          styles['section-content'],
          'xs-24 sm-24 lg-10 order-sm-3'
        )}
      >
        <More
          onClick={() => onTabChange('returns')}
          className={styles['title-link']}
          children={<h2 className={styles['title']}>{t('monthlyReturn')}</h2>}
          iconSize={20}
        />
        <BarChartWithLables
          isin={overView?.isin}
          seriesData={[
            {
              title: 'otc',
              value: overView?.faraBourseReturn1Month,
              color: 'var(--orange)',
            },
            {
              title: 'bourse',
              value: overView?.bourseReturn1Month,
              color: 'var(--turquise)',
            },
            {
              title: 'industry',
              value: overView?.industryReturn1Month,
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
        <h2 className={styles['title']}>
          {t('realCashFlow')}
          <ChevronLeftIcon size={20} />
        </h2>
        <LineChartWithMinMaxPlotlines
          isin={isin}
          seriesData={LineChartData!}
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
          onClick={() => onTabChange('technical')}
          className={styles['title-link']}
          children={
            <h2 className={mergeClass(styles['title'], styles.cursorPointer)}>
              <span className={styles['title']}>
                {t('todayTechnicalState')}
              </span>
            </h2>
          }
          iconSize={20}
        />
        <GaugeState
          titleComponent="h2"
          id="today-tech-state"
          // width={310}
          height={170}
          value={overView?.todayTechnicalState?.value}
          buyValue={overView?.todayTechnicalState?.buyValue}
          sellValue={overView?.todayTechnicalState?.sellValue}
          neutralValue={overView?.todayTechnicalState?.neutralValue}
          action={overView?.todayTechnicalState?.action}
          gaugeMargin={15}
        />
      </Col>
    </Row>
  );
};
export default OneGlance;
