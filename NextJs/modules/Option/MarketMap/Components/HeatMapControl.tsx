import { Option } from 'modules/Shared/Models';
import styles from 'public/styles/app/option/market-map/heat-map-control.module.scss';
import { useTranslation } from 'react-i18next';
import { Checkbox, Select } from 'react-kod';
import { ModesEnum, TShowCaseOption } from '../Models';

const HeatMapControl = ({
  className,
  sizeKey,
  onSelectSize,
  showCaseKey,
  onSelectShowCase,
  includeLastPrice,
  toggleInclueLastPrice,
  sizeOptions,
  showCaseOptions,
  popupTargetId,
}: {
  className?:string;
  sizeKey: string;
  onSelectSize: (key: string) => void;
  showCaseKey: string;
  onSelectShowCase: (key: string) => void;
  includeLastPrice: boolean;
  toggleInclueLastPrice: (include: boolean) => void;
  sizeOptions: Option[];
  showCaseOptions: TShowCaseOption[];
  popupTargetId?: string;
}) => {
  const { t } = useTranslation();

  const handleSizeChange = (key: string) => {
    onSelectSize(key);
  };

  const handleShowCaseChange = (key: string) => {
    const showCase = showCaseOptions.find((x) => x.key === key);
    if (showCase) {
      onSelectShowCase(key);
    }
  };

  return (
    <section
      id="heat-map-control"
      className={`${styles.wrapper} ${className}`}
    >
      <div className={styles.wrapper_select}>
        <span>{t('size')}<span className={styles.suffixLabelSelect}>:</span></span>
        <Select
          onChange={handleSizeChange}
          value={sizeKey}
          title={t('size')}
          popupTargetId={popupTargetId}
          data-testid="size-select"
          optionsWrapperProps={{
            'data-testid': 'size-select-options',
          }}
        >
          {sizeOptions.map((x) => (
            <Select.Option key={x.key} value={x.key} disabled={x.disabled} data-testid={`opt-size-select-${x.key}`}>
              {x.value}
            </Select.Option>
          ))}
        </Select>
      </div>
      <div className={styles.wrapper_select}>
        <span>{t('show')}<span className={styles.suffixLabelSelect}>:</span></span>
        <Select
          onChange={handleShowCaseChange}
          value={showCaseKey}
          title={t('show')}
          popupTargetId={popupTargetId}
          data-testid="showcase-select"
          optionsWrapperProps={{
            'data-testid': 'showcase-options',
          }}
        >
          {showCaseOptions
            .filter(
              (x) => x.mode === ModesEnum.heatmap || x.mode === ModesEnum.both
            )
            .map((x) => (
              <Select.Option key={x.key} value={x.key} data-testid={`opt-showcase-${x.key}`}>
                {x.value}
              </Select.Option>
            ))}
        </Select>
      </div>
      <div
        className={styles.wrapper_checkBox}
        data-testid="last-price-checkbox"
      >
        <Checkbox
          checked={includeLastPrice}
          onChange={() => toggleInclueLastPrice(!includeLastPrice)}
        >
          {t('lastPrice')}
        </Checkbox>
      </div>
    </section>
  );
};

export default HeatMapControl;
