import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/option/details/black-scholes.module.scss';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'react-kod';
import useBlackScholesTableData from '../../Hooks/useBlackScholesTableData';

const BlackScholesTable = () => {
  const { t } = useTranslation();
  const { data: tableData } = useBlackScholesTableData();
  const greeksData: any[] = [
    { label: 'delta', call: tableData?.callDelta, put: tableData?.putDelta },
    { label: 'teta', call: tableData?.callTeta, put: tableData?.putTeta },
    { label: 'gamma', call: tableData?.callGamma, put: tableData?.putGamma },
    { label: 'vega', call: tableData?.callVega, put: tableData?.putVega },
    { label: 'rho', call: tableData?.callRho, put: tableData?.putRho },
  ];

  return (
    <div className={styles.table}>
      <Row className={styles.theader}>
        <Col>{t('calculateBasedOn')}</Col>
        <Col>
          {t('buyOption')}{' '}
          <span className={styles.lastPrice}>
            {tableData?.underlyingAssetPrice}
          </span>
        </Col>
        <Col>
          {t('sellOption')}{' '}
          <span className={styles.lastPrice}>
            {tableData?.underlyingAssetPrice}
          </span>
        </Col>
      </Row>

      <div className={styles.tableData}>
        {greeksData.map((item, index) => (
          <Row key={index} className={styles.tableRow}>
            <Col>{t(`${item.label}`)}</Col>
            <Col>
              <ManageNumber
                type='number'
                value={item.call}
                redGreenColor
              />
            </Col>
            <Col>
              {' '}
              <ManageNumber
                type='number'
                redGreenColor
                value={item.put}
              />
            </Col>
          </Row>
        ))}
      </div>
    </div>
  );
};

export default BlackScholesTable;
