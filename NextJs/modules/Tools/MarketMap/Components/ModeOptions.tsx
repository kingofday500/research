import { Bubble, TickCircle } from 'iconsax-react';
import { ModesEnum } from 'modules/Tools/MarketMap/model';
import styles from 'public/styles/app/tools/market-map/mode-options.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Modal } from 'react-kod';
import BubbleIcon from './BubbleIcon';
import HeatMapIcon from './HeatMapIcon';

const Options = ({
  mode,
  setMode,
}: {
  mode: ModesEnum;
  setMode: (newMode: ModesEnum) => void;
}) => {
  const [isModalOpen, toggleModal] = useState<boolean>(false);
  const { t } = useTranslation();
  const openModal = (e: any) => {
    e.stopPropagation();
    toggleModal(true);
  };
  const handleSetModeInModal = (newMode: ModesEnum) => {
    toggleModal(false);
    setMode(newMode);
  };
  return (
    <div className={styles.wrapper}>
      <Button
        variant="ghost"
        className={styles['btn-mode']}
        ariaLabel="switch-heatmap-bubble"
        onClick={openModal}
      >
        {mode === 'heatmap' ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
          >
            <path
              d="M8.19961 2.25H3.79783C3.40869 2.25 3.03548 2.40804 2.76032 2.68934C2.48515 2.97064 2.33057 3.35218 2.33057 3.75V14.25C2.33057 14.6478 2.48515 15.0294 2.76032 15.3107C3.03548 15.592 3.40869 15.75 3.79783 15.75H8.19961M8.19961 2.25H14.0687C14.4578 2.25 14.831 2.40804 15.1062 2.68934C15.3813 2.97064 15.5359 3.35218 15.5359 3.75V10.5M8.19961 2.25V10.5M8.19961 15.75V10.5M8.19961 15.75H14.0687C14.4578 15.75 14.831 15.592 15.1062 15.3107C15.3813 15.0294 15.5359 14.6478 15.5359 14.25V10.5M8.19961 10.5H15.5359"
              stroke="#323E54"
            />
          </svg>
        ) : (
          <Bubble size={18} />
        )}
      </Button>
      <Modal
        id={styles['market-map-mode-switcher-modal']}
        hideCloseButton
        open={isModalOpen}
        onClose={() => toggleModal(false)}
      >
        <div id="mode-options" className={styles['mode-options']}>
          <Button
            size="medium"
            variant="gray"
            className={mode === ModesEnum.heatmap ? 'activeMode' : ''}
            onClick={() => handleSetModeInModal(ModesEnum.heatmap)}
          >
            <span className="text">
              <HeatMapIcon />
              <span>{t('thermal')}</span>
            </span>
            {mode === ModesEnum.heatmap && <TickCircle />}
          </Button>
          <Button
            size="medium"
            variant="gray"
            className={mode === ModesEnum.bubble ? 'activeMode' : ''}
            onClick={() => handleSetModeInModal(ModesEnum.bubble)}
          >
            <span className="text">
              <BubbleIcon />
              <span>{t('thermal')}</span>
            </span>
            {mode === ModesEnum.bubble && <TickCircle />}
          </Button>
        </div>
      </Modal>
    </div>
  );
};
export default Options;
