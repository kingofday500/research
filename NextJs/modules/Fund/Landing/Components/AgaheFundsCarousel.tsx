import { convertToPageUrl, shortText } from 'helpers/utils/string';
import 'keen-slider/keen-slider.min.css';
import { useKeenSlider } from 'keen-slider/react';
import Context from 'modules/Fund/Landing/Context';
import CustomImage from 'modules/Shared/Components/CustomImage';
import ChevronLeftIcon from 'modules/Shared/Components/Icons/ChevronLeftIcon';
import ChevronRightIcon from 'modules/Shared/Components/Icons/ChevronRightIcon';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import styles from 'public/styles/app/fund/landing/fund-slider.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
const AgaheFunds = () => {
  const { t } = useTranslation();
  const ctx = useContext(Context);
  const [isSliderLoaded, setSliderLoaded] = useState(false);
  const manageAlt = useManegeAltImage('fund');

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    rtl: true,
    loop: true,
    slides: {
      origin: 0,
      perView: 5.5,
      spacing: 9,
    },
    breakpoints: {
      '(max-width: 798px)': {
        slides: {
          origin: 0,
          perView: 1.5,
          spacing: 9,
        },
      },
      '(max-width: 1200px)': {
        slides: {
          origin: 0,
          perView: 4.5,
          spacing: 9,
        },
      },
      '(max-width: 1000px)': {
        slides: {
          origin: 0,
          perView: 3.5,
          spacing: 9,
        },
      },
      '(max-width: 768px)': {
        slides: {
          origin: 0,
          perView: 2.5,
          spacing: 9,
        },
      },
      '(max-width: 475px)': {
        slides: {
          origin: 0,
          perView: 1.5,
          spacing: 9,
        },
      },
    },
    created() {
      setSliderLoaded(true);
    },
  });
  const handleNavigate = (pageUrl: string) => {
    const target = '_self';
    window.open(pageUrl, target);
  };
  return (
    <div className={styles.funds_slider}>
      <p className={styles.title}>{t('agahInvestmentFunds')}</p>
      <div className={styles.navigation_wrapper}>
        <div ref={sliderRef} className="keen-slider">
          {ctx?.agahFunds &&
            ctx.agahFunds.map((item, idx) => (
              <div
                key={idx}
                className={`${styles.fund_item} ${styles.keen_slider__slide} keen-slider__slide`}
                title={`${item.name} ${item.symbol ? item.symbol : ''}`}
                onClick={() => {
                  handleNavigate(convertToPageUrl(item.pageUrl) ?? '#');
                }}
              >
                <figure className={styles.title}>
                  <figcaption>
                    {/* {shortText(item.name, 25)}{' '}
                    {item.symbol ? `(${item.symbol})` : null} */}
                    <ManageNameFund fundData={item} />
                  </figcaption>
                  <p>
                    {shortText(item.fundType, 30)}{' '}
                    {item.isEtf ? `- ${t('tradableETF')}` : null}
                  </p>
                </figure>
                  <CustomImage
                    width={40}
                    height={40}
                    avatarCharacter={item.icon}
                    alt={manageAlt(item.nickName, item.name)}
                    src={item.icon}
                  />
              </div>
            ))}
        </div>
        {/* <Carousel ref={carouselRef} {...settings}>
                        {data?.searchDTOs.map((item, idx) => (
                            <div key={idx} className="fund-item" title={`${item.name} ${item.instrumentName ? item.instrumentName : ''}`} onClick={() => { handleNavigate(item.nationalCode, item.name, item.isEtf) }}>
                                <figure className="title">
                                    <figcaption>
                                        {shortText(item.name, 25)} {item.instrumentName ? `(${item.instrumentName})` : null}
                                    </figcaption>
                                    <p>
                                        {shortText(item.fundType, 30)}  {item.isEtf ? `- ${t("tradableETF")}` : null}
                                    </p>
                                </figure>
                                {
                                    item.icon ? (
                                        <CustomImage width={40} height={40} alt="fund-icon" src={item.icon} />
                                    ) : (
                                        <div className="no-image-tag">
                                            {item.name.charAt(0)}
                                        </div>
                                    )

                                }
                            </div>
                        ))}
                    </Carousel> */}
        {isSliderLoaded && instanceRef.current && (
          <>
            <span
              className={styles.nextbtn}
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.next()
              }
            >
              <ChevronRightIcon size={25} />
            </span>
            <span
              onClick={(e: any) =>
                e.stopPropagation() || instanceRef.current?.prev()
              }
              className={styles.prevbtn}
            >
              <ChevronLeftIcon size={25} />
            </span>
          </>
        )}
      </div>
    </div>
  );
};

export default AgaheFunds;
