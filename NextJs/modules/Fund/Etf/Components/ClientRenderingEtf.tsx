import { mergeClass } from 'helpers/utils/string';
import Combination from 'modules/Fund/Shared/Components/Combination';
import FurtherInfoSection from 'modules/Fund/Shared/Components/FurtherInfoSection';
import context from 'modules/Fund/Shared/Context/EtfDetailsContext';
import useClientRenderingEtf from 'modules/Fund/Shared/Hooks/useClientRenderingEtf';
import styles from 'public/styles/app/fund/details/index.module.scss';
import { useContext } from 'react';
import { Col, Row } from 'react-kod';

const ClientRenderingEtf = () => {
  const { nationalCode } = useContext(context) ?? {};
  const { refTargetElement, data, loading } =
    useClientRenderingEtf(nationalCode);
  return (
    <Col className="xs-24 sm-24 lg-24">
      <div ref={refTargetElement}>
        <Row gutter={[0, 20]}>
          <Col className="xs-24 sm-24 lg-24">
            <FurtherInfoSection data={data?.furtherInfo} loading={loading} />
          </Col>
          <Col
            className={mergeClass(
              'xs-24 sm-24 lg-24',
              styles.combinationWrapper
            )}
          >
            <Combination data={data?.combination} isETF loading={loading} />
          </Col>
        </Row>
      </div>
    </Col>
  );
};

export default ClientRenderingEtf;
