import { mergeClass } from 'helpers/utils/string';
import { TrackDetails, useKeenSlider } from 'keen-slider/react';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import ChevronRightIcon from 'modules/Shared/Components/Icons/ChevronRightIcon';
import styles from 'public/styles/app/home2/global-prices.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';
import { TGlobalPricesItem } from '../../Models';
import GlobalPricesSliderItem from './GlobalPricesSliderItem';

interface GlobalPricesSliderProps {
  data: TGlobalPricesItem[];
  tabKey: string;
  baseCurrency: string;
  openModal: (
    e: React.MouseEvent<HTMLDivElement>,
    data: TGlobalPricesItem,
    type: string
  ) => void;
}

const GlobalPricesSlider = ({
  data,
  tabKey,
  baseCurrency,
  openModal,
}: GlobalPricesSliderProps) => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState<TrackDetails | null>(null);

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    rtl: true,
    mode: 'snap',
    slides: { perView: 5.6, spacing: 10 },
    breakpoints: {
      '(max-width: 1720px)': {
        slides: { origin: 0, perView: 4.4, spacing: 10 },
      },
      '(max-width: 1378px)': {
        slides: { origin: 0, perView: 3.4, spacing: 10 },
      },
      '(max-width: 900px)': {
        vertical: true,
        slides: { origin: 0, perView: 5 },
      },
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details);
    },
  });

  const lastIdx = currentSlide?.slides[currentSlide?.maxIdx];
  const isCryptoTab = tabKey === 'cryptos';
  const handleItemClick = (
    e: React.MouseEvent<HTMLDivElement>,
    item: TGlobalPricesItem
  ) => {
    if (!isCryptoTab) {
      openModal(e, item, tabKey);
    }
  };

  return (
    <div className={styles.navigation_wrapper}>
      <>
        {/*mobile slider*/}
        <div
          className={mergeClass('only-mobile', styles.wrapper_slider_mobile)}
        >
          <div
            className={styles.slider_mobile}
            style={{
              gridTemplateColumns: `repeat(${Math.ceil(data.length / 2)}, 1fr)`,
            }}
          >
            {data.map((item, idx) => (
              <div
                key={idx}
                className={`${styles.global_prices_item} ${isCryptoTab ? styles.cursorNotAllowed : ''}`}
                onClick={(e) => handleItemClick(e, item)}
              >
                <GlobalPricesSliderItem
                  baseCurrency={baseCurrency}
                  data={item}
                />
              </div>
            ))}
          </div>
        </div>
        {/*mobile slider*/}

        {/*desktop slider*/}
        <div
          ref={sliderRef}
          className={mergeClass(
            'only-desktop',
            'keen-slider',
            styles.global_price_slider
          )}
        >
          {data.map((item, idx) => (
            <div
              key={idx}
              className={`${styles.card} ${isCryptoTab ? styles.cursorNotAllowed : ''} keen-slider__slide`}
              onClick={(e) => handleItemClick(e, item)}
            >
              <GlobalPricesSliderItem
                baseCurrency={baseCurrency}
                data={item}
              />
            </div>
          ))}
        </div>
      </>
      {/*desktop slider */}

      {!!data.length && (
        <>
          <Button
            variant="link"
            className={`only-desktop ${styles.slider_btn} ${styles.right} ${
              !currentSlide?.rel || currentSlide?.rel === 0
                ? styles.disabled
                : ''
            }`}
            ariaLabel={t('prevSlide')}
            onClick={(e) => {
              e.stopPropagation();
              instanceRef.current?.prev();
            }}
          >
            <ChevronRightIcon />
          </Button>
          <Button
            variant="link"
            className={`only-desktop ${styles.slider_btn} ${styles.left} ${
              currentSlide?.abs === (lastIdx?.abs ?? 0) ? styles.disabled : ''
            }`}
            ariaLabel={t('nextSlide')}
            onClick={(e) => {
              e.stopPropagation();
              instanceRef.current?.next();
            }}
          >
            <ChevronLeftIcon />
          </Button>
        </>
      )}
    </div>
  );
};

export default GlobalPricesSlider;
