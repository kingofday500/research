import { apiMaskAddresses } from 'config/api/addresses';
import { IndustryDetailsContext } from 'modules/Industry/Details/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useContext } from 'react';
import { Col, Row } from 'react-kod';
import { IndustryAdditionalData } from '../Models';
import NewsAndAnalysisSection from './NewsAndAnalysisSection';
import Overview from './Overview';

const ClientRenderingIndustry = ({ symbol }: { symbol: string }) => {
  const { isin } = useContext(IndustryDetailsContext) ?? {};

  const [getIndustryAdditionalData, loading, res] =
    useApi<IndustryAdditionalData>({
      initLoading: false,
    });
  const { ref } = useIntersectionObserver({
    options: {
      visibilityPercentage: 0,
      offset: '100px',
    },
    callback(entry, _, prev) {
      if (entry.isIntersecting && !res && !prev) {
        if (loading) {
          null;
        } else {
          getIndustryAdditionalData.get(
            `${apiMaskAddresses.industryAdditionalData}?isin=${isin}`
          );
        }
      }
    },
  });
  return (
    <>
      <Row className="wrapper-section" gutter={[20, 20]}>
        <Col className="xs-24 sm-24 lg-24">
          <div ref={ref}>
            <Overview data={res} />
          </div>
        </Col>
      </Row>

      {res && (
        <NewsAndAnalysisSection
          news={res.news}
          analysis={res.analysis}
          symbol={symbol}
        />
      )}
    </>
  );
};

export default ClientRenderingIndustry;
