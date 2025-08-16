import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { mergeClass } from 'helpers/utils/string';
import { Trash } from 'iconsax-react';
import AvatarGroup from 'modules/Shared/Components/AvatarGroup';
import CompareIcon from 'modules/Shared/Components/Icons/CompareIcon';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import styles from 'public/styles/app/shared/screener/compare.module.scss';
import { MouseEvent, useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import Types from './CompareTypes';

const Compare = () => {
  const { t } = useTranslation();
  const [showModal, toggleModal] = useState(false);
  const { compareItems, compareInfo, setCompareItems, toggleCompare } =
    useContext(ScreenerContext);
  const removeStrategy = (e: any) => {
    e.stopPropagation();
    setCompareItems([]);
  };
  const handleShowModal = (e: MouseEvent) => {
    e.stopPropagation();
    toggleModal(true);
  };
  return (
    <>
      <div
        className={mergeClass(styles.compareToolbar, 'justify-between', [
          (!!compareItems?.length || (detectingIsMobile() && !!compareInfo)) &&
            !showModal,
          styles.active,
        ])}
      >
        <div
          className={mergeClass(styles.actions, styles.compare, 'only-mobile')}
        >
          <Button
            className={styles.compareButton}
            onClick={handleShowModal}
            icon={<CompareIcon color="var(--bg)" />}
            size="large"
          >
            {t('compare')}{' '}
            <span className="counter">5 / {compareItems.length}</span>
          </Button>
        </div>
        <div className={mergeClass('only-desktop', styles.compare)}>
          <AvatarGroup
            list={compareItems.map((item) => compareInfo!.avatarInfo(item))}
            max={5}
          />
          <div className={styles.actions}>
            <Button
              onClick={removeStrategy}
              icon={<Trash size={18} />}
              danger
              variant="secondary"
            >
              {t('cancel')}
            </Button>
            <Button
              onClick={handleShowModal}
              icon={<CompareIcon color="#fff" />}
            >
              {t('compare')}
            </Button>
          </div>
        </div>
      </div>
      {showModal && (
        <Types
          items={compareInfo!.compareTypes}
          onClick={(type) => compareInfo!.onSelectType(type, compareItems)}
          onClose={() => toggleModal(false)}
        />
      )}
    </>
  );
};

export default Compare;
