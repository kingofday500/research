import { ArrowLeft } from 'iconsax-react';
import { ctxStocks } from 'modules/MarketOverview/Context';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import sharedContext from 'modules/Shared/Context';
import useManageQueryParams from 'modules/Shared/Hooks/useManageQueryParams';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/market-overview/trade-value-box.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card, Col } from 'react-kod';

const TradeValueHistoryModal = dynamic(
  () => import('./TradeValueHistoryModal')
);

const TotalTradeValueBox = () => {
  const { t } = useTranslation();
  const { query, addQueryParams, deleteQueryParams } = useManageQueryParams();
  const ctx = useContext(ctxStocks);
  const openModal = () => {
    addQueryParams({ tradeValueHistory: 'true' });
  };
  const handleModalClose = () => {
    deleteQueryParams(['tradeValueHistory', 'tradeCountHistory']);
  };

  const { auth, setAuthModalInfo } = useContext(sharedContext);
  const handleOnClick = () => {
    auth
      ? openModal()
      : setAuthModalInfo({
        isOpen: true,
      });
  };

  return (
    <div className={styles.tradeValueBoxContainer}>
      <Col className="xs-24 sm-24 md-24 lg-24">
        <Card>
          <div id="trade-value-box" className={styles.tradeValueBox}>
            <div className={styles.boxTitle}>
              <p>{`${t('tradesValue')} ${t('total')}`}:</p>
              <div>
                <ManageNumber
                  type='bigNum'
                  value={ctx?.totalTradeValue}

                />
              </div>
            </div>
            <div className={styles.boxButton}>
              <Button
                onClick={handleOnClick}
                variant="link-gray"
                icon={<ArrowLeft size="18" color="#2962FF" />}
              >
                {`${t('history')} ${t('tradesValue')}
          `}
              </Button>
            </div>
          </div>
        </Card>
        {typeof window !== 'undefined' && query.tradeValueHistory === 'true' ? (
          <TradeValueHistoryModal
            open={query.tradeValueHistory === 'true'}
            onClose={handleModalClose}
          />
        ) : null}
      </Col>
    </div>
  );
};

export default TotalTradeValueBox;
