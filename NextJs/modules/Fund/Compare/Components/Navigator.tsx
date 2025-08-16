import { ArrowLeft2, ArrowRight2, Maximize2, Minus } from 'iconsax-react';
import CompareIcon from 'modules/Shared/Components/Icons/CompareIcon';
import TextEllipsis from 'modules/Shared/Components/TextEllipsis';
import styles from 'public/styles/app/fund/compare/navigator.module.scss';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import { CompareType } from '../Models';

type NavigatorProps = {
  title: string;
  goBack: () => void;
  goForward: () => void;
  openCompareTab: () => void;
  showCompareTypes: boolean;
  type: CompareType | null;

  handleToggleFullScreen: () => void;
};
const Navigator = ({
  goBack,
  goForward,
  type,
  title,
  openCompareTab,
  showCompareTypes,
  handleToggleFullScreen,
}: NavigatorProps) => {
  const { t } = useTranslation();
  return (
    <div id="navigator" data-testid="navigator-compare" className={styles.wrapper}>
      <Button
        className={styles['arrow-btn']}
        variant="gray"
        onClick={goForward}
        ariaLabel={`${t('nextSlide')} ${t('compare')}`}
      >
        <ArrowRight2 />
      </Button>
      {type !== null && (
        <Button
          icon={
            <CompareIcon
              width="20"
              height="20"
              // strokeWidth="3"
              color={'var(--textBtn)'}
            />
          }
          variant={'solid'}
          data-testid={'active-compare-btn'}
          onClick={openCompareTab}
        >
          <TextEllipsis children={title} color="var(--textBtn)" />
        </Button>
      )}
      <div className={styles.wrapper_arrow_fullScreen}>
        <Button
          className={styles['arrow-btn']}
          variant="gray"
          onClick={goBack}
          ariaLabel={`${t('prevSlide')} ${t('compare')}`}
        >
          <ArrowLeft2 />
        </Button>
        <Button
          size="small"
          className={styles['max-full-screen']}
          id={'max-full-screen'}
          variant="gray"
          onClick={handleToggleFullScreen}
          ariaLabel={t('maximize')}
        >
          <Maximize2 size={18} />
        </Button>
        <Button
          size="small"
          id="min-full-screen"
          className={styles['min-full-screen']}
          variant="gray"
          onClick={handleToggleFullScreen}
          ariaLabel={t('minimize')}
        >
          <Minus size={18} />
        </Button>
      </div>
    </div>
  );
};

export default Navigator;
