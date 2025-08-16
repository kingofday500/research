import { apiMaskAddresses } from 'config/api/addresses';
import { mergeClass } from 'helpers/utils/string';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import context from 'modules/Stock/Details/Context';
import styles from 'public/styles/app/stock/details/index.module.scss';
import { useContext } from 'react';
import { Col } from 'react-kod';
import { StockAdditionalData } from '../../Models';
import CoGroupSymbols from './CoGroupSymbols';
import Company from './Company';
import EventsSection from './EventsSection';
import NewsAndAnalysisSection from './NewsAndAnalysis';

const ClientRenderingStock = ({
  symbol,
  eventsActiveTab,
  onEventsTabChange,
}: {
  symbol: string;
  eventsActiveTab: string;
  onEventsTabChange: (tab: string) => void;
}) => {
  const { instrumentIsin } = useContext(context) ?? {};

  const [getStockAdditionalData, loading, res] = useApi<StockAdditionalData>({
    initLoading: false,
  });
  const { ref } = useIntersectionObserver({
    options: {
      visibilityPercentage: 0,
      offset: '100px',
    },
    callback(entry,_,prev) {
      if (entry.isIntersecting && !res && !prev ) {
          getStockAdditionalData.get(
            `${apiMaskAddresses.stockAdditionalData}?isin=${instrumentIsin}`
          );
      }
    },
  });
  return (
    <>
      <Col className="xs-24 sm-24 lg-24">
        <div ref={ref}>
          <EventsSection
            activeTab={eventsActiveTab}
            onTabChange={onEventsTabChange}
            data={res?.events}
            loading={loading}
          />
        </div>
      </Col>
      <Col className="xs-24 sm-24 lg-24">
        <Company data={res?.company} />
      </Col>
      <Col className="xs-24 sm-24 lg-24 ">
        <CoGroupSymbols />
      </Col>
      <Col
        className={mergeClass('xs-24 sm-24 lg-24', styles.newsAnalysisWrapper)}
      >
        {res && (
          <NewsAndAnalysisSection
            news={res.news}
            analysis={res.analysis}
            symbol={symbol}
          />
        )}
      </Col>
    </>
  );
};

export default ClientRenderingStock;
