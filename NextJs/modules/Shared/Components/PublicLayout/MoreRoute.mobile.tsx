import {
  navigateTo,
  navigateToFundCompare,
  navigateToMarketOverview,
} from 'config/routes';
import {
  BuyCrypto,
  Candle,
  DocumentFilter,
  MoreCircle,
  RulerPen,
} from 'iconsax-react';
import styles from 'public/styles/app/public-layout/header/user-modal/more-route.module.scss';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'react-kod';
import HeaderWithBack from '../HeaderWithBack.mobile';
import CompareIcon from '../Icons/CompareIcon';
import GridIcon from '../Icons/GridIcon';
import RouteItemByBackColor from '../RouteItemByBackColor';

const MoreRoute = () => {
  const { t } = useTranslation();
  const [openModal, setToggleModal] = useState(false);
  const listRout = useMemo(() => {
    return [
      {
        title: t('InvestmentFunds'),
        items: [
          {
            name: `${t('zero')} ${t('till')} ${t('hundred')} ${t('fund')}`,
            icon: <BuyCrypto size="24" color="var(--textBtn)" />,
            color: 'var(--purple)',
            href: navigateTo.fundScreenerLanding,
          },
          {
            name: `${t('view')} ${t('fund')}`,
            icon: <Candle size="24" color="var(--textBtn)" />,
            color: 'var(--yellow)',
            href: navigateToMarketOverview({ marketTab: 'funds' }),
          },
          {
            name: `${t('compare')} ${t('fund')}`,
            icon: <CompareIcon width="24" height="24" color="var(--textBtn)" />,
            color: 'var(--pink)',
            href: navigateToFundCompare('', ['14010078924', '14004856587']),
          },
          {
            name: `${t('watch')} ${t('mutual')}`,
            icon: <DocumentFilter size="24" color="var(--textBtn)" />,
            color: 'var(--orange)',
            href: navigateTo.fundScreener,
          },
          {
            name: `${t('watch')} ${t("etf")} (ETF)`,
            icon: <DocumentFilter size="24" color="var(--textBtn)" />,
            color: 'var(--green)',
            href: navigateTo.fundScreenerEtf,
          },
        ],
      },
      {
        title: t('stock'),
        items: [
          {
            name: t('watch'),
            icon: <DocumentFilter size="24" color="var(--textBtn)" />,
            color: 'var(--orange)',
            href: navigateTo.stockScreener,
          },
          {
            name: `${t('view')} ${t('stocks')}`,
            icon: <Candle size="24" color="var(--textBtn)" />,
            color: 'var(--purple)',
            href: navigateToMarketOverview({ marketTab: 'stocks' }),
          },
        ],
      },
      {
        title: t('tools'),
        items: [
          {
            name: t('marketMap'),
            icon: <GridIcon size={20} color="var(--textBtn)" />,
            color: 'var(--turquise)',
            href: navigateTo.marketMap,
          },
          {
            name: t('technicalAnalysisTool'),
            icon: <RulerPen size="24" color="var(--textBtn)" />,
            color: 'var(--blue)',
            href: navigateTo.technicalTools,
          },
        ],
      },
    ];
  }, []);
  return (
    <div className={styles.wrapper}>
      <span
        className={`${styles.more_icon} ${openModal ? styles.active : ''}`}
        onClick={() => setToggleModal((prev) => !prev)}
      >
        <MoreCircle size={24} />
        {t('more')}
      </span>
      {openModal && (
        <Modal
        animationType='slideInLeft'
          className={styles.modal}
          hideCloseButton={true}
          fullscreen
          open={openModal}
        >
          <HeaderWithBack
            title={t('more')}
            onBack={() => setToggleModal(false)}
          />

          {/* <Navigation onClickBack={() => setToggleModal(false)}>
            {t('more')}
          </Navigation> */}
          <div className={styles.category_wrapper}>
            {listRout.map((category, idx) => (
              <div key={idx} className={styles.category_item}>
                <span className={styles.category_title}>{category.title}</span>
                <div className={styles.route_wrapper}>
                  {category.items.map((route, routeIdx) => (
                    <RouteItemByBackColor
                      key={routeIdx}
                      wrapperClassName={styles.route_item}
                      data={route}
                      clickAfterChangeRoute={() => setToggleModal(false)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MoreRoute;
