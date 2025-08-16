import { mergeClass } from "helpers/utils/string";
import Combination from "modules/Fund/Shared/Components/Combination";
import FurtherInfoSection from "modules/Fund/Shared/Components/FurtherInfoSection";
import context from 'modules/Fund/Shared/Context/MutualDetailsContext';
import useClientRenderingMutual from "modules/Fund/Shared/Hooks/useClientRenderingMutual";
import styles from 'public/styles/app/fund/details/index.module.scss';
import { useContext } from "react";
import { Col, Row } from 'react-kod';


const ClientRenderingMutual = () => {
  const { nationalCode } = useContext(context) ?? {};
  const { refTargetElement, data, loading } = useClientRenderingMutual(
  nationalCode
  );
  return (
    <Col className="xs-24 sm-24 lg-24">
      <div ref={refTargetElement}>
        <Row gutter={[0, 20]}>
          <Col className="lg-24 sm-24 xs-24">
            <FurtherInfoSection data={data?.furtherInfo} />
          </Col>
          <Col
            className={mergeClass(
              styles.combinationWrapper,
              '"lg-24 sm-24 xs-24"'
            )}
          >
            <Combination data={data?.combination} />
          </Col>
        </Row>
      </div>
    </Col>
  );
};

export default ClientRenderingMutual;
