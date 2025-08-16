import { TrackDetails, useKeenSlider } from 'keen-slider/react';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import ChevronRightIcon from 'modules/Shared/Components/Icons/ChevronRightIcon';
import styles from 'public/styles/app/shared/slider-horizontal.module.scss';
import { ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'react-kod';

const SliderHorizontal = ({
  list,
  perView = 4.5,
  perViewMobile = 1.5,
  spacing = 24,
  rlt = true,
  navigatorMode = 'circle',
  customBreakpoints,
}: {
  list: ReactNode[];
  perView?: number;
  perViewMobile?: number;
  spacing?: number;

  rlt?: boolean;
  navigatorMode?: 'circle' | 'cylinder';
  customBreakpoints?: any;
}) => {
  const [trackDetails, setTrackDetails] = useState<TrackDetails>();
  const lastIdx = trackDetails?.slides[trackDetails?.maxIdx];

  const { t } = useTranslation();
  const [ref, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: false,
    rtl: rlt,
    initial: 0,
    mode: 'snap',
    renderMode: 'performance',
    slides: {
      perView: perView,
      spacing: spacing,
      // origin:2322
    },
    breakpoints: customBreakpoints
      ? customBreakpoints
      : {
          '(max-width: 650px)': {
            slides: {
              origin: 0,
              perView: perViewMobile,
              spacing: spacing,
            },
          },
          '(min-width: 650px)': {
            slides: {
              origin: 0,
              perView: 2.5,
              spacing: spacing,
            },
          },
          '(min-width: 850px)': {
            slides: {
              origin: 0,
              perView: 3.5,
              spacing: spacing,
            },
          },
          '(min-width: 1200px)': {
            slides: {
              // origin: 0,
              perView: 3.5,
              spacing: spacing,
            },
          },

          '(min-width: 1560px)': {
            slides: {
              perView: 4.5,
              spacing: spacing,
            },
          },
          // '(min-width: 1780px)': {
          //   slides: {
          //     perView: 5.5,
          //     spacing: spacing,
          //   },
          // },
        },
    slideChanged(slider) {
      // const details = slider.track.details;
      // slider.on('dragStarted', () => {
      //   if (details?.slides[details?.maxIdx].distance < 0.75) {
      //     // slider.destroy();
      //   }
      // });
      setTrackDetails(slider.track.details);
    },
  });
  return (
    <div className={styles.container}>
      <div ref={ref} className={`keen-slider ${styles.wrapper}`}>
        {!!list?.length && (
          <>
            <Button
              variant="link"
              className={`${styles.slider_btn} ${styles[navigatorMode]} ${styles.right} ${
                trackDetails?.rel === 0 || !trackDetails?.rel ? 'disabled' : ''
              }`}
              ariaLabel={t('prevSlide')}
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.prev()
              }
            >
              <ChevronRightIcon />
            </Button>
            <Button
              variant="link"
              className={`${styles.slider_btn} ${styles[navigatorMode]} ${styles.left} 
${lastIdx?.abs && trackDetails?.rel && lastIdx?.abs === trackDetails?.rel ? 'disabled' : ''}
            `}
              ariaLabel={t('nextSlide')}
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.next()
              }
            >
              <ChevronLeftIcon />
            </Button>
          </>
        )}
        {list?.map((item, index) => (
          <div key={index} className="keen-slider__slide">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SliderHorizontal;
