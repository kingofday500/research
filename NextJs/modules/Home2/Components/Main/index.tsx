import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { ReceiptSearch, SearchNormal1 } from 'iconsax-react';
import { useMain } from 'modules/Home2/Hooks/Main/useMain';
import { THomeResponse } from 'modules/Home2/Models';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import TypingEffect from 'modules/Shared/Components/TypingEffect';
import styles from 'public/styles/app/home2/main/index.module.scss';
import { BourseIndex } from './BourseIndex';
import { InOutRealCash } from './InOutRealCash';
import Container from 'modules/Shared/Components/Container';
//import DoubleChevronDownIcon from 'modules/Shared/Components/Icons/DoubleChevronDownIcon';

export const Main = () => {
  const {
    t,
    textsForTyping,
    scrollToMarketOverview,
    showSearchModal,
    mainImage,
  } = useMain();
  return (
    <Container className={styles.main}>
      <div className={mergeClass(styles.introColumn,"only-desktop")}>
        <div className={styles.introduction}>
          <p className={styles.title}>
            <span className={styles.coName}>{t('agah')}</span>
            <span className={styles.name}>{t('research')}</span>
          </p>
          <TypingEffect
            className={styles.typingText}
            textArray={
              isFeatureConfirmed(featuresEnum.news) &&
              isFeatureConfirmed(featuresEnum.analysis)
                ? textsForTyping
                : textsForTyping.slice(0, 3)
            }
          />
        </div>
        <div className={styles.wrapperFakeSearch}>
          <div onClick={showSearchModal} className={styles.fakeSearch}>
            <span>جستجوی سهام، صندوق و ...</span>
            <SearchNormal1 size={28} />
          </div>

          <CustomLink
            className={styles.beginnerLinkText}
            href={navigateTo.fundScreenerBeginner}
          >
            <ReceiptSearch color="var(--blue)" size={20} />
            {t('titleLinkBeginner')}
          </CustomLink>
        </div>
      </div>
      <div className={styles.imgColumn}>
        <BoxFloating
          top={'190px'}
          left={320}
          duration={12}
          isTransparent
          fixedAnimation
          className={mergeClass(styles.cashflowBox, 'only-desktop')}
        >
          <InOutRealCash />
        </BoxFloating>
        <BoxFloating
          top={'300px'}
          left={270}
          duration={9}
          isTransparent
          fixedAnimation
          className={styles.bourseIndexBox}
        >
          <BourseIndex />
        </BoxFloating>
        <CustomImage
          className={mergeClass(styles.img, 'only-desktop')}
          src={mainImage.src}
          width={396}
          height={549}
          priority
          loading="eager"
          alt={mainImage.alt}
        />
        {/* <div className={styles.wrapper_svg_gradient}>
            <ShapeLinearGradientMain />
          </div> */}
      </div>
      {/* <div
        onClick={scrollToMarketOverview}
        aria-label="scroll to market over view section"
        className={styles.scrollTo}
      >
        <div className={styles.bgWrapper} role="button">
          <span className={styles.iconWrapper}>
            <DoubleChevronDownIcon color={'var(--purple)'} />
          </span>
        </div>
      </div> */}
    </Container>
  );
};
