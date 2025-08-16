import styles from 'public/styles/app/shared/symbol-info.module.scss';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'react-kod';
const SymbolInfo = ({
  symbol,
  title = 'fundSymbolInfo',
  className = '',
}: {
  symbol: string;
  title?: string;
  className?: string;
}) => {
  const { t } = useTranslation();

  return (
    <div className={`${styles.fund_symbol_info} ${className}`}>
      <Row id={styles.fund_symbol_info_row}>
        <Col className="lg-24 sm-24 xs-24">
          <h2 className={styles.title}>{t(title)}</h2>
        </Col>
        <Col className="lg-24 sm-24 xs-24">
          <div className={styles.market_name}>{symbol}</div>
        </Col>
      </Row>
    </div>
  );
};
export default SymbolInfo;
