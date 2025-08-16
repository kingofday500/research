import { TrackDetails, useKeenSlider } from 'keen-slider/react';
import Empty from 'modules/Shared/Components/Empty';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import ChevronRightIcon from 'modules/Shared/Components/Icons/ChevronRightIcon';
import styles from 'public/styles/app/fund/best.module.scss';
import { useState } from 'react';
import { FixedIncomeItem, GoldItem } from '../models';
import CarouselCard from './CarouselCard';

const CoverFlowCarousel = <T extends GoldItem | FixedIncomeItem>({
  data,
  type,
}: {
  data: T[];
  type: 'Gold' | 'FixedIncome';
}) => {
  const [details, setDetails] = useState<TrackDetails | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, instanceRef] = useKeenSlider(
    {
      loop: true,
      slides: {
        origin: 'center',
        perView: 5,
        spacing: -30,
      },
      detailsChanged(s: { track: { details: TrackDetails } }) {
        setDetails(s.track.details);
      },

      breakpoints: {
        '(max-width: 780px)': {
          slides: {
            origin: 'center',
            perView: 2.7,
            spacing: -40,
          },
        },
        '(max-width: 550px)': {
          slides: {
            origin: 'center',
            perView: 1.8,
            spacing: -60,
          },
        },
        '(max-width: 420px)': {
          slides: {
            origin: 'center',
            perView: 1.5,
          },
        },
        '(max-width: 360px)': {
          slides: {
            origin: 'center',
            perView: 1.14,
          },
        },
      },
      slideChanged(slider) {
        setCurrentSlide(slider.track.details.rel);
      },
    },
    [
      (slider) => {
        let timeout: any;
        let mouseOver = false;
        function clearPrevTimeout() {
          clearTimeout(timeout);
        }
        function prevTimeout() {
          clearTimeout(timeout);
          if (mouseOver) return;
          timeout = setTimeout(() => {
            slider.next();
          }, 5000);
        }
        slider.on('created', () => {
          slider.container.addEventListener('mouseover', () => {
            mouseOver = true;
            clearPrevTimeout();
          });
          slider.container.addEventListener('mouseout', () => {
            mouseOver = false;
            prevTimeout();
          });
          prevTimeout();
        });
        slider.on('dragStarted', clearPrevTimeout);
        slider.on('animationEnded', prevTimeout);
        slider.on('updated', prevTimeout);
      },
    ]
  );
  function scaleStyle(idx: number, hasParent?: boolean) {
    if (!details) return {};
    const slide = details.slides[idx];
    const centerItem = details.abs === slide.abs;
    const prevCenterItem = details.abs === slide.abs - 1;
    const nextCenterItem = details.abs === slide.abs + 1;
    const lastRightItem = details.abs === slide.abs - 2;
    const lastLeftItem = details.abs === slide.abs + 2;
    if (hasParent) {
      return {
        zIndex: centerItem ? 3 : prevCenterItem || nextCenterItem ? 2 : 1,
      };
    } else if (Math.round(slide.portion) == 1) {
      return {
        opacity: 1,
        transition: 'all .3s  cubic-bezier(0.645, 0.045, 0.355, 1)',
        transform: `scale(${
          centerItem ? 1 : prevCenterItem || nextCenterItem ? 0.76 : 0.52
        }) ${
          lastRightItem
            ? 'translateX(-150px)'
            : lastLeftItem
              ? 'translateX(150px)'
              : ''
        }`,
      };
    }

    return {
      transition: 'all .1s cubic-bezier(0.645, 0.045, 0.355, 1)',
      opacity: 0,
      transform: `scale(.52)`,
    };
  }
  function addAttribute(idx: number) {
    if (!details) return {};
    const slide = details.slides[idx];
    const centerItem = details.abs === slide.abs;
    return !centerItem && true;
  }
  // data.sort((a, b) => a.rank! - b.rank!).slice(0, 9);
  return (
    <div className={styles['fund-best-carousel']}>
      {data.length === 0 ? (
        <Empty />
      ) : (
        <>
          <div ref={sliderRef} className={`keen-slider zoom-out`}>
            {data.map((item, idx: number) => (
              <div
                key={idx}
                className="keen-slider__slide"
                style={scaleStyle(idx, true)}
              >
                <CarouselCard
                  type={type}
                  data={item}
                  style={scaleStyle(idx)}
                  data-lastindex={addAttribute(idx)}
                />
              </div>
            ))}
          </div>
          {instanceRef.current && (
            <span className={styles['carousel-navigator']}>
              <span
                className={styles['navigator-left']}
                onClick={instanceRef.current?.prev}
              >
                <ChevronLeftIcon />
              </span>
              <span
                className={styles['navigator-right']}
                onClick={instanceRef.current?.next}
              >
                <ChevronRightIcon />
              </span>
            </span>
          )}
          {instanceRef.current && (
            <div className={'dots'}>
              {[
                ...Array(
                  instanceRef.current.track.details?.slides.length
                ).keys(),
              ].map((idx) => {
                return (
                  <span
                    key={idx}
                    onClick={() => {
                      instanceRef.current?.moveToIdx(idx);
                    }}
                    className={'dot' + (currentSlide === idx ? ' active' : '')}
                  />
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CoverFlowCarousel;
