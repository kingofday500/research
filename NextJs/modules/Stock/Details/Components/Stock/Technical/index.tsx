import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import context from 'modules/Stock/Details/Context';
import { TechnicalIndicatorResponse } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/shared/technical.module.scss';
import { useContext } from 'react';
import { Col, Row } from 'react-kod';
import IndicatorsInfo from './IndicatorsInfo';
import Pivots from './Pivots';

const TechnicalState = ({}) => {
  const ctx = useContext(context);
  const [_, loading, data] = useApi<TechnicalIndicatorResponse>({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.stockDetailsIndicators}?isin=${ctx?.instrumentIsin}`,
    cachingLifeTimeInSeconds: 600,
  });

  return (
    <div id="technical" className={styles.technical}>
      <Row gutter={[30, 30]}>
        <IndicatorsInfo
          loading={loading}
          oneDay={data?.indicators.oneDay}
          oneWeek={data?.indicators.oneWeek}
          oneMonth={data?.indicators.oneMonth}
        />
        <Col className="xs-24 sm-24">
          <Pivots
            loading={loading}
            lastMonth={data?.pivots.lastMonth}
            lastSeason={data?.pivots.lastSeason}
            lastYear={data?.pivots.lastYear}
          />
        </Col>
      </Row>
    </div>
  );
};
export default TechnicalState;
