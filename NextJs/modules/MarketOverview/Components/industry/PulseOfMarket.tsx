import { navigateToMarketInfo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { ctxIndustry } from 'modules/MarketOverview/Context';
import { IAffectIndustry } from 'modules/MarketOverview/models';
import NegativePositiveProgressCell from 'modules/Shared/Components/Cells/NegativePositiveProgressCell';
import TechnicalStatusCell from 'modules/Shared/Components/Cells/TechnicalStatusCell';
import LiveDataValue from 'modules/Shared/Components/LiveDataValue';
import More from 'modules/Shared/Components/More';
import Table, { TableColumns } from 'modules/Shared/Components/Table';
import Title from 'modules/Shared/Components/Title';
import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import styles from 'public/styles/app/market-overview/pulse-of-Market.module.scss';
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from 'react-kod';

const PulseOfMarket = () => {
  const [detectMobile, setIsMobile] = useState(false);
  const { t } = useTranslation();
  const ctx = useContext(ctxIndustry);

  const handleRowClick = (params: any) => {
    const target = '_self';
    window.open(params.pageUrl, target);
  };
  const pulseOfMarketColumns: TableColumns<IAffectIndustry>[] = useMemo(
    () => [
      {
        title: 'industry',
        key: 'name',
        headClassName: 'nowrap',
        sortable: true,
        render: (key, item) => <div className="have-icon">{item.name}</div>,
      },
      {
        title: `%  ${t('change')}`,
        key: 'changePercentageRelativeToPreviousDay',
        sortable: true,
        headClassName: 'nowrap',
        render: (key, item) => (
          <LiveDataValue
            type="percent"
            event={WebSocketEvents.stockLastPrice}
            id={item.isin}
            prop="lastPriceChangePercent"
            value={item.changePercentageRelativeToPreviousDay}
          />
        ),
      },
      {
        title: 'technicalState',
        key: 'technicalId',
        sortable: true,
        headClassName: 'nowrap',
        render: (key, item) => (
          <TechnicalStatusCell
            detectColorBy={item.technicalId}
            text={item.technical}
          />
        ),
      },
      {
        title: 'scale',
        key: 'scaleTitle',
        sortable: true,
        headClassName: 'nowrap',
        render: (key, item) => <span>{item.scaleTitle}</span>,
      },
      {
        title: `${t('count')} ${t('stocks')} ${t('allowed')}`,
        key: 'count',
        sortable: true,
        headClassName: 'nowrap',
        render: (key, item) => <span>{item.count}</span>,
      },
      {
        title: t('positiveAndNegativeShares'),
        key: 'negativeCount',
        headClassName: `nowrap ${styles.progressCellWrapper}`,
        cellClassName: 'rtl',
        render: (key, item) => (
          <NegativePositiveProgressCell
            positive={{ max: item.count, value: item.positiveCount }}
            negative={{ max: item.count, value: item.negativeCount }}
          />
        ),
      },
    ],
    [t]
  );

  return (
    <div className={styles.pulseOfMarketWrapper}>
      <div className={styles.header}>
        <Title size="extra-large" mobileSize="medium">
          {'pulseOfMarket'}
        </Title>

        <div className="only-desktop">
          <More
            href={navigateToMarketInfo({
              object: 'industry',
              category: 'effectsOnMarket',
              col: 'changePercentageRelativeToPreviousDay',
              sort: 'desc',
            })}
          />
        </div>
      </div>
      <Card>
        <div
          className={`${styles.pulseOfMarketWrapperTable} vertical-scroll-bar`}
        >
          <Title
            size="small"
            as="h4"
            children="industryIndex"
            className={mergeClass('only-mobile', styles.industryIndexTitle)}
          />
          <Table
            headerTextAlign="right"
            contentTextAlign="right"
            handleRowClick={handleRowClick}
            sortable
            initSort={{
              key: 'changePercentageRelativeToPreviousDay',
              mode: 'desc',
            }}
            columns={pulseOfMarketColumns}
            data={ctx?.affect ?? []}
            anchorCell
            className="vertical-scroll-bar"
          />
        </div>
      </Card>
    </div>
  );
};

export default PulseOfMarket;
