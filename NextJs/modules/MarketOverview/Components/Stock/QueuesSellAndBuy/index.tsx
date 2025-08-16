import { navigateToMarketInfo } from 'config/routes';
import { SunFog } from 'iconsax-react';
import useControlQueueSellAndBuy from 'modules/MarketOverview/Hooks/useControlQueueSellAndBuy';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/queues-sell-and-buy.module.scss';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row, Spinner, Tab, Tabs } from 'react-kod';
import HistoryCalLineChartWithProgressBar from './HistoryCalLineChartWithProgressBar';
import QueueTable from './QueueTable';
import { mergeClass } from 'helpers/utils/string';

const QueuesSellAndBuy = ({
  isPreOpening,
}: {
  isPreOpening: boolean | undefined;
}) => {
  const { refTargetElement, loading, data } = useControlQueueSellAndBuy();
  const { t } = useTranslation();

  const tabRender = useMemo(() => {
    return [
      {
        key: 'all',
        chart: (
          <HistoryCalLineChartWithProgressBar
            id="all"
            series={data?.all.series}
            itemsProgress={data?.all.progress}
            loading={loading}
          />
        ),
        sellTable: <QueueTable data={data?.all.sellTable} />,
        buyTable: <QueueTable data={data?.all.buyTable} />,
      },
      {
        key: 'largeShares',
        chart: (
          <HistoryCalLineChartWithProgressBar
            id="large-shares"
            series={data?.largeShares.series}
            itemsProgress={data?.largeShares.progress}
            loading={loading}
          />
        ),
        sellTable: <QueueTable data={data?.largeShares.sellTable} />,
        buyTable: <QueueTable data={data?.largeShares.buyTable} />,
      },
      {
        key: 'mediumShares',
        chart: (
          <HistoryCalLineChartWithProgressBar
            id="medium-shares"
            series={data?.mediumShares.series}
            itemsProgress={data?.mediumShares.progress}
            loading={loading}
          />
        ),
        sellTable: <QueueTable data={data?.mediumShares.sellTable} />,
        buyTable: <QueueTable data={data?.mediumShares.buyTable} />,
      },
      {
        key: 'smallShares',
        chart: (
          <HistoryCalLineChartWithProgressBar
            id="small-shares"
            series={data?.smallShares.series}
            itemsProgress={data?.smallShares.progress}
            loading={loading}
          />
        ),
        sellTable: <QueueTable data={data?.smallShares.sellTable} />,
        buyTable: <QueueTable data={data?.smallShares.buyTable} />,
      },
    ];
  }, [data]);
  return (
    <div
      id="queues-sell-and-buy"
      ref={refTargetElement}
      className={styles.wrapper}
    >
      <Row gutter={20}>
        <Col>
          <Title
            size="extra-large"
            mobileSize="medium"
            style={{ marginBottom: ' 0.625rem' }}
          >
            {t('buySellQueues')}
          </Title>
        </Col>
        <Col>
          {isPreOpening && (
            <Row className={styles.preOpening}>
              <Col>
                <SunFog size="24" color="var(--orange)" />
              </Col>
              <Col>{t('preOpening')}</Col>
            </Row>
          )}
        </Col>
      </Row>

      <Tabs variant="pill">
        {tabRender.map((item) => (
          <Tab key={item.key} title={t(item.key)} tabKey={item.key}>
            <Row gutter={[0, 20]}>
              <Col className="xs-24 sm-24">
                <Card
                  className={mergeClass([loading, styles.loadingCardQueue])}
                  title={<div></div>}
                  // extra={<More href="" />}
                >
                  {loading ? <Spinner /> : item.chart}
                </Card>
              </Col>
              <Col className="xs-24 sm-24">
                <Row gutter={[20, 20]}>
                  <Col className="xs-24 sm-24 md-12">
                    <Card
                      className={mergeClass([loading, styles.loadingCardQueue])}
                      title={
                        <div className="green">{t('symbolsWithBuyQueue')}</div>
                      }
                      extra={
                        <More
                          href={navigateToMarketInfo({
                            object: 'stocks',
                            category: 'buySellQueues',
                            queue_type: '2',
                            col: 'queueValue',
                            sort: 'desc',
                          })}
                          target={'_self'}
                        />
                      }
                    >
                      {loading ? <Spinner /> : item.buyTable}
                    </Card>
                  </Col>
                  <Col className="xs-24 sm-24 md-12">
                    <Card
                      className={mergeClass([loading, styles.loadingCardQueue])}
                      title={
                        <div className="red">{t('symbolsWithSellQueue')}</div>
                      }
                      extra={
                        <More
                          href={navigateToMarketInfo({
                            object: 'stocks',
                            category: 'buySellQueues',
                            queue_type: '1',
                            col: 'queueValue',
                            sort: 'desc',
                          })}
                          target={'_self'}
                        />
                      }
                    >
                      {loading ? <Spinner /> : item.sellTable}
                    </Card>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Tab>
        ))}
      </Tabs>
    </div>
  );
};

export default QueuesSellAndBuy;
