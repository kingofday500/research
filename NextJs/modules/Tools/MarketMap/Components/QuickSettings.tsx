import { TabButtons } from 'react-kod';
import styles from 'public/styles/app/tools/market-map/index.module.scss';
import { useTranslation } from 'react-i18next';
import { ModesEnum, QuickSetting } from '../model';
import FiltersToggle from './FiltersToggle';

const QuickSettings = ({
  data,
  activeSetting,
  onSelectSetting,
}: {
  data: QuickSetting[];
  activeSetting: QuickSetting | null;
  onSelectSetting: (setting: QuickSetting) => void;
}) => {
  const { t } = useTranslation();

  const handleSelectSetting = (key: string) => {
    const setting = data.find(
      (x) => `id-${x.sizeKey}-${x.showCaseKey}` === key
    );
    if (setting) {
      onSelectSetting(setting);
    }
  };
  return (
    <>
      <section id="quick-settings" className={styles['quick-settings']}>
        <FiltersToggle mode={ModesEnum.heatmap} forMobile={false} />
        <span className={styles.separator}></span>
        <span className={styles['tabs-lbl']}>{t('default')}:</span>
        <TabButtons
          hideScrollBar
          activeKey={
            activeSetting
              ? `id-${activeSetting.sizeKey}-${activeSetting.showCaseKey}`
              : ''
          }
          onChange={handleSelectSetting}
          tabs={data.map((x) => ({
            key: `id-${x.sizeKey}-${x.showCaseKey}`,
            text: x.title,
          }))}
          variant='bordered'
        />
        <span className={styles.separator}></span>
      </section>
    </>
  );
};
export default QuickSettings;
