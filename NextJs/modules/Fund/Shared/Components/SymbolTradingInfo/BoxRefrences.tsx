import addreses from 'config/api/addresses';
import { navigateToTechnicalAnalysis } from 'config/routes';
import { Refresh, TrendUp } from 'iconsax-react';
import CustomLink from 'modules/Shared/Components/CustomLink';
import CodalIcon from 'modules/Shared/Components/Icons/CodalIcon';
import TSETMCIcon from 'modules/Shared/Components/Icons/TSETMCIcon';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/shared/box-references.module.scss';
import { useState, useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
const TradeHistoryModal = dynamic(
  () => import('../../../../Shared/Components/SymbolTradeHistoryModal')
);

interface IBoxRefences {
  symbol: string;
  instrumentIsin: string;
  codalUrl: string;
  tsetmcURL: string;
}
const BoxRefrences = (props: IBoxRefences) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [tradeHistorModalIsOpen, toggleTradeHistoryModal] = useState(
    router.query.tradeHistory === 'true' ? true : false
  );
  const { t } = useTranslation();
  const handleOpenModal = () => {
    startTransition(() => {
      toggleTradeHistoryModal(true);
    });
  };
  return (
    <div className={styles.boxRefrences}>
      <div className={styles.boxRow}>
        <CustomLink
          href={navigateToTechnicalAnalysis(props.instrumentIsin!)}
          ta
        >
          <TrendUp size={16} />
          <span>{t('technicalTools')}</span>
        </CustomLink>
        <Button
          variant="link-gray"
          disabled={isPending}
          onClick={handleOpenModal}
          icon={<Refresh size={16} />}
        >
          {t('tradeHistory')}
        </Button>
      </div>
      <div className={styles.boxRow}>
        <a target="_blank" rel="noreferrer" href={props.tsetmcURL}>
          <TSETMCIcon />
          <span>TSETMC</span>
        </a>
        <a
          target="_blank"
          rel="noreferrer"
          aria-label={t('codal')}
          href={props.codalUrl}
        >
          <CodalIcon />
        </a>
      </div>
      {tradeHistorModalIsOpen && (
        <TradeHistoryModal
          address={addreses.fundDetailsTradeHistory}
          symbol={props.symbol}
          instrumentIsin={props.instrumentIsin}
          onClose={() => toggleTradeHistoryModal(false)}
        />
      )}
    </div>
  );
};
export default BoxRefrences;
