import { Flash } from 'iconsax-react';
import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import { StrategyTypeEnum } from 'modules/Shared/Models/Screener2';
import dynamic from 'next/dynamic';
import styles from 'public/styles/app/shared/screener/strategies-button.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge, Button } from 'react-kod';

const StrategiesModal = dynamic(() => import('./StrategiesModal'), {
  ssr: false,
});
const StrategiesButton = () => {
  const [modalIsOpen, toggleModal] = useState(false);
  const { t } = useTranslation();
  const { selectedStrategy } = useContext(ScreenerContext);
  const { auth, setAuthModalInfo } = useContext(SharedContext);
  const handleClick = () => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    toggleModal(true);
  };
  return (
    <>
      <Button
        data-testid="btn-strategies-modal"
        variant={'secondary'}
        className={styles.strageiesBtn}
        ariaLabel={t('strategyTypes')}
        onClick={handleClick}
      >
        <Flash color="currentColor" size={18} />
        {t('strategy')}
        {!!selectedStrategy &&
          selectedStrategy.type !== StrategyTypeEnum.user &&

          <span className='only-mobile'> (1)</span>}
        {!!selectedStrategy &&
          selectedStrategy.type !== StrategyTypeEnum.user &&
          <span className='only-desktop'><Badge>1</Badge></span>}
      </Button>
      {modalIsOpen && <StrategiesModal back={() => toggleModal(false)} />}
    </>
  );
};
export default StrategiesButton;
