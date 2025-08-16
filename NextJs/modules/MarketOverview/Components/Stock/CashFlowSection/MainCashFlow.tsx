import infoDescription from 'config/api/realData/tooltipInfo.json';
import { Refresh2 } from 'iconsax-react';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import Title from 'modules/Shared/Components/Title';
import sharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/market-overview/cashflow.module.scss';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Card } from 'react-kod';
import useInOutCashFlowInstrumentData from '../../../Hooks/useInOutCashFlowInstrumentData';
import CombinationLineAndCandleChart from '../../Shared/CombinationLineAndCandleChart';
import InOutCashFlowHistoryModal from './InOutCashFlowHistoryModal';

const MainCashFlow = ({ chartId }: { chartId: string }) => {
  const { t } = useTranslation();
  const router = useRouter();
  const { candleData, lineData } = useInOutCashFlowInstrumentData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { auth, setAuthModalInfo } = useContext(sharedContext);

  const openModal = () => {
    router.replace(
      {
        query: { inOutCashFlowHistory: 'true' },
      },
      undefined,
      {
        shallow: true,
      }
    );
    setIsModalOpen(true);
  };
  const handleModalClose = () => {
    delete router.query.inOutCashFlowHistory;

    router.replace(
      {
        query: { ...router.query },
      },
      undefined,
      {
        shallow: true,
      }
    );
    setIsModalOpen(false);
  };
  const handleOnClick = () => {
    auth
      ? openModal()
      : setAuthModalInfo({
        isOpen: true,
      });
  };
  useEffect(() => {
    if (router.query.inOutCashFlowHistory === 'true') {
      setIsModalOpen(true);
    }
  }, []);
  return (
    <>
      <Card
        id="main-cash-flow-stock-overview"
        extra={
          <Button
            className="only-desktop"
            onClick={(e) => handleOnClick()}
            variant="link-gray"
            icon={<Refresh2 color="var(--blue)" size={18} />}
          >
            {t('history')}
          </Button>
        }
        title={
          <div className={styles.tooltipWrapper}>
            <Title as="h4" children="netInOutCashFlow" />
            <InfoTooltip title={infoDescription.netInOutCashFlowStock} />
          </div>
        }
      >
        <CombinationLineAndCandleChart
          height={150}
          chartId={chartId}
          extraButton={
            <Button
              className="only-mobile"
              data-testid="history"
              onClick={(e) => handleOnClick()}
              variant="link-gray"
              icon={<Refresh2 color="var(--blue)" size={18} />}
            >
              {t('history')}
            </Button>
          }
          data={{
            lineData,
            candleData,
          }}
        />
        <div className={styles.netFlowContainer}>
          {t('netFlow')} :{' '}
          <ManageNumber
            type='bigNum'
            option={{ prefix: t("baseCurrency") }}
            className={styles.netFlowNumber}
            value={Number(lineData?.[lineData?.length! - 1]?.[1])}
          />
        </div>
      </Card>
      {isModalOpen ? (
        <InOutCashFlowHistoryModal
          data-testid="cashflow-history-modal"
          open={isModalOpen}
          onClose={handleModalClose}
        />
      ) : null}
    </>
  );
};

export default MainCashFlow;
