import { Setting4, Share } from 'iconsax-react';
import CustomSharing from 'modules/Shared/Components/CustomSharing';
import styles from 'public/styles/app/option/market-map/index.adaptive.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Col, Modal, Row, Select, TabButtons } from 'react-kod';
//import { BubbleControlState } from '../Hooks/useBubbleControl';
import MainContext from '../Contexts/MainContext';
import { ModesEnum, TQuickSetting, TShowCaseOption, TSizeOption } from '../Models';
//import BubbleAxisControl from './BubbleAxisControl';
//import BubbleIcon from './BubbleIcon';
import FiltersToggle from './FiltersToggle';
import HeatMapControl from './HeatMapControl';
import HeatMapIcon from './HeatMapIcon';
import { mergeClass } from 'helpers/utils/string';
import BubbleIcon from './BubbleIcon';
interface MarketMapAdaptiveProps {
  heatMap: {
    activeSetting: TQuickSetting | null;
    onSelectSetting: (s: TQuickSetting | null) => void;
    quickSettings: TQuickSetting[];

    includeLastPrice: boolean;
    sizeKey: any;
    onSelectSize: (key: string) => void;
    showCaseKey: any;
    onSelectShowCase: (key: string) => void;
    toggleInclueLastPrice: (include: boolean) => void;
    showCaseOptions: TShowCaseOption[];
    sizeOptions: TSizeOption[];
  };
  // bubble: {
  //   selectBubbleSize: (key: string) => void;
  //   bubbleState: BubbleControlState;
  //   showCaseOptions: TShowCaseOption[];
  //   selectX: (key: string) => void;
  //   selectY: (key: string) => void;
  //   swapAxis: () => void;
  // };
  pageTitle: string;
}

const Actions = ({ heatMap, pageTitle }: MarketMapAdaptiveProps) => {
  const { t } = useTranslation();
  const {
    mode,
    setMode,
    heatMap: { sizeOptions },
  } = useContext(MainContext);
  const [openSetting, setOpenSetting] = useState(false);
  const toggleModalSetting = () => {
    setOpenSetting((prev) => !prev);
  };
  const handleSelectSetting = (key: string) => {
    const setting = heatMap.quickSettings.find(
      (x) => `id-${x.sizeKey}-${x.showCaseKey}` === key
    );
    if (setting) {
      heatMap.onSelectSetting(setting);
    }
  };
  return (
    <section
      id="controls_adaptive"
      className={mergeClass(
        styles.controls,
        styles.controls_adaptive,
        'only-mobile'
      )}
    >
      <Row gutter={[0, 20]}>
        <Col className="xs-24 sm-24">
          <Row
            gutter={10}
            className={`${styles.headerWrapper} horizontal-scroll-bar`}
          >
            {/* <Col className={mode === 'heatmap' ? 'xs-10 sm-10' : 'xs-14 sm-14'}> */}
            <Select
              value={mode}
              className={styles.select_mode_switcher}
              onChange={(e) => setMode(e as ModesEnum)}
            >
              <Select.Option key={ModesEnum.heatmap} value={ModesEnum.heatmap}>
                <span className={styles.option_select}>
                  <HeatMapIcon />
                  <span>{t('thermal')}</span>
                </span>
              </Select.Option>
              <Select.Option key={ModesEnum.bubble} value={ModesEnum.bubble}>
                <span className={styles.option_select}>
                  <BubbleIcon />
                  <span>{t('bubble')}</span>
                </span>
              </Select.Option>
            </Select>
            {/* </Col> */}
            {/* <Col className={mode === 'heatmap' ? 'xs-8 sm-8' : 'xs-10 sm-10'}> */}
            <FiltersToggle
              forMobile={true}
              classNameBtn={styles.filter_toggle_adaptive}
              mode={mode}
            />
            {/* </Col> */}
            {mode === 'heatmap' && (
              // <Col className="xs-6 sm-6">
              <Button
                onClick={toggleModalSetting}
                className={styles.btn_setting}
                variant="secondary"
                icon={<Setting4 size={16} />}
              >
                {t('settings')}
              </Button>
              // </Col>
            )}
          </Row>
        </Col>
        <Col
          className={`xs-24 sm-24 center ${mode === 'bubble' ? styles.wrapper_bubbleAxis_control : ''}`}
        >
          {mode === 'heatmap' && (
            <>
              <TabButtons
                hideScrollBar
                activeKey={
                  heatMap.activeSetting
                    ? `id-${heatMap.activeSetting.sizeKey}-${heatMap.activeSetting.showCaseKey}`
                    : ''
                }
                onChange={handleSelectSetting}
                tabs={heatMap.quickSettings.map((x) => ({
                  key: `id-${x.sizeKey}-${x.showCaseKey}`,
                  text: x.title,
                }))}
              />
              {openSetting && (
                <Modal
                  id="heatMapControl"
                  className={styles.modalHeatMapControl}
                  open={openSetting}
                  onClose={toggleModalSetting}
                  title={
                    <Row gutter={10}>
                      <Col>
                        <Setting4 size={22} />
                      </Col>
                      <Col>{t('settings')}</Col>
                    </Row>
                  }
                  footer={
                    <CustomSharing
                      icon={
                        <div className={styles.sharingButton}>
                          <Share size={18} />
                          {t('share')}
                        </div>
                      }
                      title={pageTitle ?? ''}
                      description={pageTitle ?? ''}
                      hasHardText
                    />
                  }
                >
                  <HeatMapControl
                    includeLastPrice={heatMap.includeLastPrice}
                    sizeKey={heatMap.sizeKey}
                    onSelectSize={heatMap.onSelectSize}
                    showCaseKey={heatMap.showCaseKey}
                    onSelectShowCase={heatMap.onSelectShowCase}
                    toggleInclueLastPrice={heatMap.toggleInclueLastPrice}
                    showCaseOptions={heatMap.showCaseOptions}
                    sizeOptions={heatMap.sizeOptions}
                    popupTargetId="heatMapControl-body"
                  />
                </Modal>
              )}
            </>
          )}
          {/* {mode === 'bubble' && (
            <BubbleAxisControl
              sizeKey={bubble?.bubbleState.size.key}
              sizeOptions={sizeOptions}
              onSelectSize={bubble.selectBubbleSize}
              onSelectX={bubble.selectX}
              onSelectY={bubble.selectY}
              swapAxis={bubble.swapAxis}
              x={bubble?.bubbleState.x.key}
              y={bubble?.bubbleState.y.key}
              showCaseOptions={bubble.showCaseOptions}
            />
          )} */}
        </Col>
      </Row>
    </section>
  );
};

export default Actions;
