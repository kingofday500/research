import { ArrowDown2, ArrowUp2 } from 'iconsax-react';
import styles from 'public/styles/app/option/market-map/index.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import MainContext from '../Contexts/MainContext';
import { ModesEnum } from '../Models';
import ModeOptions from './ModeOptions';
import { mergeClass } from 'helpers/utils/string';
const ModeSwitcher = () => {
  const { mode, setMode } = useContext(MainContext);
  const [modeIsChanging, toggleModeChange] = useState(false);
  const { t } = useTranslation();
  const toggleMode = () => {
    toggleModeChange(true);
    setMode(mode === ModesEnum.bubble ? ModesEnum.heatmap : ModesEnum.bubble);
    setTimeout(() => toggleModeChange(false), 1000);
  };

  return (
    <>
      <ModeOptions mode={mode} setMode={setMode} />
      <div
        id="mode-switcher"
        className={mergeClass(styles['mode-switcher'], styles[`${mode}-mode`])}
        onClick={toggleMode}
      >
        <svg
          className={mergeClass([modeIsChanging,`${styles.animated} ${styles.animate_fadeInDown}`])}
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          {mode === 'heatmap' ? (
            <>
              <path
                d="M11.3832 3H5.71653C5.21556 3 4.73511 3.21071 4.38088 3.58579C4.02664 3.96086 3.82764 4.46957 3.82764 5V19C3.82764 19.5304 4.02664 20.0391 4.38088 20.4142C4.73511 20.7893 5.21556 21 5.71653 21H11.3832M11.3832 3H18.9387C19.4397 3 19.9202 3.21071 20.2744 3.58579C20.6286 3.96086 20.8276 4.46957 20.8276 5V14M11.3832 3V14M11.3832 21V14M11.3832 21H18.9387C19.4397 21 19.9202 20.7893 20.2744 20.4142C20.6286 20.0391 20.8276 19.5304 20.8276 19V14M11.3832 14H20.8276"
                stroke="url(#paint0_linear_16988_14185)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_16988_14185"
                  x1="12.3276"
                  y1="3"
                  x2="12.3276"
                  y2="21"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#30CC5A" />
                  <stop offset="1" stopColor="#F63538" />
                </linearGradient>
              </defs>
            </>
          ) : (
            <>
              <path
                stroke="url(#paint0_linear_19752_4714)"
                strokeMiterlimit="10"
                strokeWidth="1.5"
                d="M15.59 12.26a5.13 5.13 0 100-10.26 5.13 5.13 0 000 10.26z"
              ></path>
              <path
                stroke="url(#paint1_linear_19752_4714)"
                strokeMiterlimit="10"
                strokeWidth="1.5"
                d="M6.36 19.44a3.08 3.08 0 100-6.16 3.08 3.08 0 000 6.16z"
              ></path>
              <path
                stroke="url(#paint2_linear_19752_4714)"
                strokeMiterlimit="10"
                strokeWidth="1.5"
                d="M16.62 22a2.56 2.56 0 100-5.12 2.56 2.56 0 000 5.12z"
              ></path>
              <defs>
                <linearGradient
                  id="paint0_linear_19752_4714"
                  x1="15.59"
                  x2="15.59"
                  y1="2"
                  y2="12.26"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FF9800"></stop>
                  <stop offset="0.474" stopColor="#26C6DA"></stop>
                  <stop offset="1" stopColor="#9575CD"></stop>
                </linearGradient>
                <linearGradient
                  id="paint1_linear_19752_4714"
                  x1="6.36"
                  x2="6.36"
                  y1="13.28"
                  y2="19.44"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FF9800"></stop>
                  <stop offset="0.474" stopColor="#26C6DA"></stop>
                  <stop offset="1" stopColor="#9575CD"></stop>
                </linearGradient>
                <linearGradient
                  id="paint2_linear_19752_4714"
                  x1="16.62"
                  x2="16.62"
                  y1="16.88"
                  y2="22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FF9800"></stop>
                  <stop offset="0.474" stopColor="#26C6DA"></stop>
                  <stop offset="1" stopColor="#9575CD"></stop>
                </linearGradient>
              </defs>
            </>
          )}
        </svg>
        <span className={styles['text-wrapper']}>
          <span
            className={mergeClass(styles.text, styles['heatmap-text'], [
              modeIsChanging,
              `${styles.animated} ${styles.animate_fadeInDown}`,
            ])}
          >
            {mode === 'heatmap' ? t('heatMarketMap') : t('bubbleMarketMap')}
          </span>
          <span className={styles['icons-wrapper']}>
            <ArrowUp2 size={16} />
            <ArrowDown2 size={16} />
          </span>
        </span>
      </div>
    </>
  );
};
export default ModeSwitcher;
