import { navigateToFundScreener } from 'config/routes';
import { ArchiveBox } from 'iconsax-react';
import { useFundsInvestment } from 'modules/Home2/Hooks/FundsInvestment/useData';
import { useTopOnes } from 'modules/Home2/Hooks/FundsInvestment/useTopOnes';
import CloseIcon from 'modules/Shared/Components/Icons/ClosedIcon';
import styles from 'public/styles/app/home2/bestFunds/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Button, Col, Modal, Row } from 'react-kod';
import { TopFunds } from '../../Shared/TopFunds';

const TopFundsModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const { loading, data } = useFundsInvestment(true);
  const {
    push,
    handleFilterNavigate,
    activeTab,
    columns,
    handleRowClick,
    setActiveTab,
    tabs,
  } = useTopOnes(data,true);
  return (
    <Modal
      className={styles.modal_best_fund}
      open={isOpen}
      onClose={() => onClose()}
      hideCloseButton
      footer={
        <Button
          className={`w-100`}
          onClick={() => {
            push(
              navigateToFundScreener({
                filters: [handleFilterNavigate(activeTab)],
                sort: { type: 'desc', id: '8' },
                groupId: 2,
                isEtfScreener: true,
              })
            );
          }}
          size="large"
        >
          {t('watching')} {t('all')}
        </Button>
      }
    >
      <Row className={styles.header_Modal}>
        <Row gutter={10}>
          <Col>
            <ArchiveBox size={22} color="var(--text)" />
          </Col>
          <Col className={styles.header_label}>{t('theBestFunds')}</Col>
        </Row>
        <div onClick={() => onClose()}>
          <CloseIcon />
        </div>
      </Row>
      <div className={styles.wrapper_top_fund_table}>
        <TopFunds
          loading={loading}
          columns={columns}
          tabs={tabs}
          handleRowClick={handleRowClick}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>
    </Modal>
  );
};

export default TopFundsModal;
