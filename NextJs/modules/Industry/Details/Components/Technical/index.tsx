import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import styles from 'public/styles/app/shared/technical.module.scss';
import { useContext } from 'react';
import { Col, Row } from 'react-kod';
import { IndustryDetailsContext } from '../../Context';
import { TechnicalIndicatorResponse } from '../../Models';
import IndicatorsInfo from './IndicatorsInfo';
import Pivots from './Pivots';

const TechnicalState = ({}) => {
  const { isin } = useContext(IndustryDetailsContext) ?? {};

  const [indicators, loading, data] = useApi<TechnicalIndicatorResponse>({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.industryDetailsIndicators}?isin=${isin}`,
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
