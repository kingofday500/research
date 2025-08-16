import homePageStatic from 'config/api/realData/home.json';
import { navigateToFundCompare } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import BoxFloating from 'modules/Shared/Components/BoxFloating';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/home2/funds-investment.module.scss';
import { useTranslation } from 'react-i18next';
import BgGradientShadow from '../../Shared/BgGradientShadow';
import { InvestmentsFundsBox } from './InvestmentsFunds';
import { RealNetBuySellFlow } from './RealNetBuySellFlow';
import TopOnes from './TopOnes';

const Boxes = ({ hovered }: { hovered: boolean }) => {
  const { t } = useTranslation();
  return (
    <div className={mergeClass(styles.boxesWrapper, [hovered, styles.hovered])}>
      <div className={styles.bgGradientWrapper}>
        <BgGradientShadow />
      </div>
      <div className={mergeClass(styles.hoverImage, [hovered, styles.hovered])}>
        <CustomImage
          src={'/img/safe.png'}
          width={104}
          height={100}
          alt={t('cowboyIcon')}
        />
      </div>
      <BoxFloating
        className={mergeClass(styles.topFundsBox, styles.box)}
        zIndex={2}
        //isChangePosition={hovered}
        top={hovered ? -80 : 70}
        right={hovered ? '-2%' : '10%'}
        duration={12}
      >
        <TopOnes />
      </BoxFloating>
      <BoxFloating
        className={mergeClass(styles.topFundsArrowBox, styles.box, [
          hovered,
          styles.hovered,
        ])}
        zIndex={10}
        //isChangePosition={hovered}
        top={hovered ? 60 : 85}
        isTransparent
        right={hovered ? 'calc(-2% + 670px)' : 'calc(10% + 630px)'}
        duration={16}
      >
        <svg
          style={{ marginTop: '20px' }}
          xmlns="http://www.w3.org/2000/svg"
          width="47"
          height="21"
          viewBox="0 0 47 21"
          fill="none"
        >
          <path
            d="M2.24396 0.365061C1.84268 -0.0143983 1.20976 0.00329539 0.8303 0.404581C0.450842 0.805866 0.468535 1.43878 0.86982 1.81824L2.24396 0.365061ZM45.9581 11.8704C46.2135 11.3807 46.0237 10.7767 45.534 10.5213L37.5544 6.35883C37.0647 6.1034 36.4607 6.29329 36.2053 6.78296C35.9499 7.27263 36.1397 7.87665 36.6294 8.13208L43.7224 11.832L40.0224 18.925C39.767 19.4147 39.9569 20.0187 40.4465 20.2741C40.9362 20.5296 41.5402 20.3397 41.7956 19.85L45.9581 11.8704ZM0.86982 1.81824C8.36358 8.90441 14.6461 13.1202 21.5422 14.7458C28.4417 16.3722 35.8024 15.3701 45.3714 12.3619L44.7716 10.454C35.3322 13.4214 28.3831 14.3036 22.0011 12.7992C15.6158 11.2939 9.64517 7.36371 2.24396 0.365061L0.86982 1.81824Z"
            fill="#143366"
          />
        </svg>
        <span>{t('theBestFunds')}</span>
      </BoxFloating>
      <CustomLink
        href={navigateToFundCompare('', ['14010078924', '14004856587'])}
      >
        <BoxFloating
          className={mergeClass(styles.compareBox, styles.box)}
          isChangePosition={hovered}
          zIndex={3}
          top={hovered ? 117 : 165}
          right={hovered ? 'calc(50% + 100px)' : 'calc(10% + 625px)'}
          duration={11}
        >
          <CustomImage
            src={'/img/compare.webp'}
            width={219}
            height={130}
            alt={homePageStatic.altImage.compareFund}
          />
        </BoxFloating>
      </CustomLink>

      <BoxFloating
        className={mergeClass(styles.compareArrowBox, styles.box)}
        zIndex={10}
        //isChangePosition={hovered}
        top={hovered ? 300 : 355}
        right={hovered ? "82%" : "80%"}
        isTransparent
        duration={16}
      >
        <svg
          width="45"
          height="19"
          viewBox="0 0 45 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.16676 15.7943C0.622232 15.7021 0.106041 16.0688 0.0138188 16.6133C-0.0784042 17.1578 0.288263 17.674 0.832794 17.7662L1.16676 15.7943ZM43.8965 1.04743C43.8365 0.498411 43.3428 0.101995 42.7938 0.162003L33.847 1.13991C33.298 1.19992 32.9016 1.69363 32.9616 2.24264C33.0216 2.79166 33.5153 3.18808 34.0644 3.12807L42.017 2.25882L42.8862 10.2115C42.9462 10.7605 43.44 11.1569 43.989 11.0969C44.538 11.0369 44.9344 10.5432 44.8744 9.99414L43.8965 1.04743ZM0.999778 16.7803L0.832794 17.7662C11.0016 19.4884 18.5675 19.4986 25.203 17.0148C31.8417 14.5298 37.4021 9.60362 43.6822 1.78217L42.9024 1.15608L42.1227 0.529993C35.9276 8.24549 30.6427 12.843 24.5018 15.1417C18.3578 17.4415 11.21 17.4953 1.16676 15.7943L0.999778 16.7803Z"
            fill="#00549A"
          />
        </svg>
        <span>{t('compare')}</span>
      </BoxFloating>

      <RealNetBuySellFlow hovered={hovered} />
      <InvestmentsFundsBox hovered={hovered} />
    </div>
  );
};

export default Boxes;
