import { mergeClass } from 'helpers/utils/string';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import styles from 'public/styles/app/stock/details/index.module.scss';
import { Col, Row } from 'react-kod';
import Context from '../../Context';
import { StockBaseInfoResponse } from '../../Models';

import OptionDueDate from 'modules/Stock/Details/Components/Option/DueDate';
import TopInfo from './TopInfo/TopInfo';

const OptionPage = ({ data }: { data: StockBaseInfoResponse }) => {

  return (
    <ContextProvider isinList={[data?.instrumentIsin as string]}>
      <Context.Provider value={data}>
        <PageWrapper
          id="option"
          className={mergeClass(styles.stock,)}
        >
          <Row className="wrapper-section" gutter={[20, 20]}>
            <Col className="xs-24 sm-24 lg-24">
              <TopInfo />
            </Col>
            <Col className="xs-24 sm-24 lg-24">
              <OptionDueDate data={data} />
            </Col>
          </Row>
        </PageWrapper>
      </Context.Provider>
    </ContextProvider>
  );
};
export default OptionPage;
