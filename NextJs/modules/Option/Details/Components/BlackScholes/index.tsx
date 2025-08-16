import styles from 'public/styles/app/option/details/black-scholes.module.scss';
import { Col, Row } from "react-kod";
import { IBshBaseData } from '../../Models';
import BlackScholesForm from "./BlackScholesForm";
import BlackScholesTable from "./BlackScholesTable";

const BlackScholes = ({ data }: { data: IBshBaseData }) => {
  return (
    <Row gutter={[0, 20]} className={styles.wrapper}>
      <Col className="xs-24 sm-24 md-24 xl-4">
        <BlackScholesForm data={data} />
      </Col>
      <Col className="xs-24 sm-24 md-24 xl-16">
        <BlackScholesTable />
      </Col>
    </Row>
  );
};

export default BlackScholes;

