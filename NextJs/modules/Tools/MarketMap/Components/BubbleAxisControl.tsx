import { ArrowSwapHorizontal } from 'iconsax-react';
import styles from 'public/styles/app/tools/market-map/index.module.scss';
import { useTranslation } from 'react-i18next';
import { Button, Select } from 'react-kod';
import { ModesEnum, ShowCaseOption, SizeOption } from '../model';

const BubbleAxisControl = ({
  sizeKey,
  sizeOptions,
  x,
  y,
  showCaseOptions,
  onSelectSize,
  onSelectX,
  onSelectY,
  swapAxis,
}: {
  sizeKey: string;
  sizeOptions: SizeOption[];
  showCaseOptions: ShowCaseOption[];
  x: string;
  y: string;
  onSelectSize: (key: string) => void;
  onSelectX: (key: string) => void;
  onSelectY: (key: string) => void;
  swapAxis: () => void;
}) => {
  const { t } = useTranslation();
  //const { updateData } = useContext(MarketMapContext);
  const handleSizeChange = (key: string) => {
    //updateData();
    onSelectSize(key);
  };
  const handleXChanges = (key: string) => {
    //updateData();
    onSelectX(key);
  };
  const handleYChanges = (key: string) => {
    //updateData();
    onSelectY(key);
  };
  const xLabel = showCaseOptions.find((o) => o.key === x)?.value;
  const yLabel = showCaseOptions.find((o) => o.key === y)?.value;
  return (
    <section id="bubble-axis-controls" className={styles.wrapper_bubble_axis}>
      <div className={`${styles['bubble-axis-controls']} only-desktop`}>
        <Select
          onChange={handleSizeChange}
          value={sizeKey}
          label={`${t('size')}:`}
          title={`${t('size')}`}
        >
          {sizeOptions.map((x) => (
            <Select.Option key={x.key} value={x.key}>
              {x.value}
            </Select.Option>
          ))}
        </Select>
        <Select
          onChange={handleXChanges}
          value={x}
          label={`${t('axis')} X:`}
          title={`${t('axis')} X`}
        >
          {showCaseOptions
            .filter(
              (x) => x.mode === ModesEnum.both || x.mode === ModesEnum.bubble
            )
            .map((x) => (
              <Select.Option key={x.key} value={x.key}>
                {x.value}
              </Select.Option>
            ))}
        </Select>
        <Button
          variant="ghost"
          id="btn-swap"
          className={styles['btn-swap']}
          onClick={swapAxis}
        >
          <ArrowSwapHorizontal size={24} />
        </Button>
        <Select
          onChange={handleYChanges}
          value={y}
          label={`${t('axis')} Y:`}
          title={`${t('axis')} Y`}
        >
          {showCaseOptions.map((x) => (
            <Select.Option key={x.key} value={x.key}>
              {x.value}
            </Select.Option>
          ))}
        </Select>
      </div>

      <div className={'wrapper_axis_in_mobile only-mobile'}>
        <span className={styles.separator}></span>
        <Button
          variant="gray"
          id="btn-swap"
          className={styles['btn-swap']}
          onClick={swapAxis}
        >
          <label>X: {xLabel}</label>
          <ArrowSwapHorizontal size={16} />
          <label>Y: {yLabel}</label>
        </Button>
        <span className={styles.separator}></span>
      </div>
    </section>
  );
};
export default BubbleAxisControl;
