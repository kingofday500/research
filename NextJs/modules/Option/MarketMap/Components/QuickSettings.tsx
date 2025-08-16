import { TabButtons } from 'react-kod';
import styles from 'public/styles/app/option/market-map/index.module.scss';
import { useTranslation } from 'react-i18next';
import { ModesEnum, TQuickSetting } from '../Models';
import FiltersToggle from './FiltersToggle';

const QuickSettings = ({
  data,
  activeSetting,
  onSelectSetting,
}: {
  data: TQuickSetting[];
  activeSetting: TQuickSetting | null;
  onSelectSetting: (setting: TQuickSetting) => void;
}) => {
  const { t } = useTranslation();

  const handleSelectSetting = (key: string) => {
    const setting = data.find(
      (x) => `id${x.sizeKey ? `-${x.sizeKey}` : ''}-${x.showCaseKey}` === key
    );
    if (setting) {
      onSelectSetting(setting);
    }
  };
  const createId = ({
    sizeKey,
    showCaseKey,
  }: {
    sizeKey: string | null;
    showCaseKey: string;
  }) => `id${sizeKey ? `-${sizeKey}` : ''}-${showCaseKey}`;
  return (
    <>
      <section id="quick-settings" className={styles['quick-settings']}>
        <FiltersToggle mode={ModesEnum.heatmap} forMobile={false} />
        <span className={styles.separator}></span>
        <span className={styles['tabs-lbl']}>{t('default')}:</span>
        <TabButtons
          hideScrollBar
          className={styles.options}
          activeKey={activeSetting ? createId(activeSetting) : ''}
          onChange={handleSelectSetting}
          tabs={data.map((x) => ({
            key: createId(x),
            text: x.title,
            id: createId(x),
          }))}
          variant="bordered"
        />
        <span className={styles.separator}></span>
      </section>
    </>
  );
};
export default QuickSettings;
