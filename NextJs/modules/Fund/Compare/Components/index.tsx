import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { AddSquare, ArrowLeft, ArrowLeft2 } from 'iconsax-react';
import Context from 'modules/Fund/Compare/Context/CompareContext';
import CompareTypeItems, {
  default as compareTypeItems,
  default as compareTypes,
} from 'modules/Fund/Shared/Models/compareTypes';
import AuthOverlay from 'modules/Shared/Components/AuthOverlay';
import CustomLink from 'modules/Shared/Components/CustomLink';
import EmptyListWithAction from 'modules/Shared/Components/EmptyListWithAction';
import LinkButton from 'modules/Shared/Components/LinkButton';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import SidebarWrapper from 'modules/Shared/Components/SidebarWrapper';
import { ChartRangeType } from 'modules/Shared/Models';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/fund/compare/index.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FullScreen } from 'react-kod';
import FiltersContext from '../Context/FiltersContext';
import fundCompareColors from '../Models/fundCompareColors';
import { CompareType, FundCompareBaseInfoItem } from '../Models/index';
import Screener from './Content/Screener';
import Navigator from './Navigator';
import ListFundsCompare from './Sidebar/ListFundsCompare';
import ListFundsCompareMobile from './Sidebar/ListFundsCompare.mobile';

const FundSearchModal = dynamic(() => import('./FundSearchModal'), {
  ssr: false,
});
const CompareTypes = dynamic(() => import('./CompareTypes'), { ssr: false });
// const Screener = dynamic(() => import('./Screener'), { ssr: false });
const ReturnsTrend = dynamic(() => import('./Content/ReturnsTrend'), {
  ssr: false,
});
const Returns = dynamic(() => import('./Content/Returns'), { ssr: false });
const ProfitSharing = dynamic(() => import('./Content/ProfitSharing'), {
  ssr: false,
});
const AssetComposition = dynamic(() => import('./Content/AssetComposition'), {
  ssr: false,
});
const TopFiveIndustries = dynamic(() => import('./Content/TopFiveIndustries'), {
  ssr: false,
});
const ClosingPriceBubble = dynamic(
  () => import('./Content/ClosingPriceBubble'),
  {
    ssr: false,
  }
);
const NavCancellationStatisticalDiff = dynamic(
  () => import('./Content/NavCancellationStatisticalDiff'),
  { ssr: false }
);
const LeverageRatio = dynamic(() => import('./Content/LeverageRatio'), {
  ssr: false,
});
const NetCashFlow = dynamic(() => import('./Content/NetCashFlow'), {
  ssr: false,
});
const NetAssetValue = dynamic(() => import('./Content/NetAssetValue'), {
  ssr: false,
});

const Compare = ({ data }: { data: FundCompareBaseInfoItem[] }) => {
  const { t } = useTranslation();
  const router = useRouter();
  const [type, setType] = useState(
    router.query.type ? (router.query.type as unknown as CompareType) : null
  );
  const [showCompareTypes, setShowCompareTypes] = useState(
    router.query.type ? false : true
  );
  const [showEmptyCompare, setShowEmptyCompare] = useState(false);
  const [showAddFundModal, setShowAddFundModal] = useState(false);
  const [fundsInfo, setFundsInfo] = useState(
    data.map((item, idx) => ({ ...item, color: fundCompareColors[idx] }))
  );
  const [filter, setFilter] = useState<{
    dates: [null | Date, null | Date];
    range: ChartRangeType | null;
  }>({
    range: ChartRangeType.OneYear,
    dates: [null, null],
  });
  const handleChangeCompareType = (t: string) => {
    router.replace({
      query: { type: t, nationalCode: router.query.nationalCode },
    });
    setType(parseInt(t) as CompareType);
    setShowCompareTypes(false);
  };

  const [isFullScreen, setToggle] = useState(false);

  const handleToggleFullScreen = () => {
    setToggle((prev) => !prev);
  };

  const handleChangeCompareTypeWithLoop = (type: 'forward' | 'backward') => {
    setShowCompareTypes(false);
    const currentType = parseFloat(router.query.type?.toString() ?? '');
    const currentNc = router.query.nationalCode;
    const types = compareTypes.map((x) => x.type);
    const filteredTypes = Object.values(CompareType).filter(
      (value) => typeof value === 'number' && types.includes(value.toString())
    );
    const updatedTypeIndex = () => {
      if (type === 'backward')
        return currentType
          ? filteredTypes.indexOf(currentType) - 1
          : filteredTypes.length - 1;
      else
        return currentType ===
          parseFloat(compareTypes[compareTypeItems.length - 1].type)
          ? 0
          : filteredTypes.indexOf(currentType) + 1;
    };
    const updatedType = filteredTypes[updatedTypeIndex()];
    setType(updatedType as CompareType);
    if (currentNc)
      router.replace(
        {
          query: { type: updatedType, nationalCode: router.query.nationalCode },
        },
        undefined,
        {
          shallow: true,
        }
      );
    else
      router.replace(
        {
          query: { type: updatedType },
        },
        undefined,
        {
          shallow: true,
        }
      );
  };
  const handleSetFunds = (f: FundCompareBaseInfoItem) => {
    setFundsInfo((s) => {
      const setColor = fundCompareColors.filter(
        (color) => !s.some((fund) => fund.color === color)
      )?.[0];

      return [...s, { ...f, color: setColor }];
    });
    let newQ = { ...router.query };
    if (Array.isArray(router.query.nationalCode))
      newQ.nationalCode = [
        ...(router.query.nationalCode as string[]),
        f.nationalCode,
      ];
    else if (!router.query.nationalCode) newQ.nationalCode = [f.nationalCode];
    else
      newQ.nationalCode = [router.query.nationalCode as string, f.nationalCode];
    router.replace(
      {
        ...router,
        query: newQ,
      },
      undefined,
      { shallow: true }
    );
    if (fundsInfo.length > 0) setShowEmptyCompare(false);
  };
  const handleRemoveFund = (nc?: string) => {
    if (!nc) {
      setFundsInfo([]);
      setShowEmptyCompare(true);
      // router.replace(navigateTo.fundScreener);
    } else {
      setFundsInfo((s) => {
        if (s.length === 1) {
          router.replace({ query: { type: type } }, undefined, {
            shallow: true,
          });
          setShowEmptyCompare(true);
        } else {
          let newQ = { ...router.query };
          if (Array.isArray(newQ.nationalCode)) {
            newQ.nationalCode = (newQ.nationalCode as string[]).filter(
              (x) => x !== nc
            );
            router.replace(
              {
                query: newQ,
              },
              undefined,
              {
                shallow: true,
              }
            );
          }
        }
        return s.filter((x) => x.nationalCode !== nc);
      });
    }

    if (fundsInfo.length === 0) setShowEmptyCompare(true);
  };
  return (
    <Context.Provider
      value={{
        type,
        setType,
        // type: typeQ ? typeQ as unknown as CompareType : CompareType.screenerInfo,
        fundsInfo,
        removeFund: handleRemoveFund,
        addFund: (f) => handleSetFunds(f),
      }}
    >
      <SidebarWrapper
        as={PageWrapper}
        // id={styles['fund-compare']}
        // `page ${!showCompareTypes ? `type-${type}` : ''} `
        className={mergeClass(
          'page',
          [!showCompareTypes, `type-${type}`],
          styles.fund_compare
        )}
        // activeTabKey=""
        // tabs={[]}
        breadCrumbItems={[
          {
            key: 'home',
            label: <CustomLink href={navigateTo.home}>{t('home')}</CustomLink>,
          },
          {
            key: 'investmentFunds',
            label: (
              <CustomLink href={navigateTo.fundScreenerLanding}>
                {t('investmentFunds')}
              </CustomLink>
            ),
          },
          {
            key: 'fundsCompare',
            label: t('fundsCompare'),
          },
        ]}
        breadCrumbFrontComp={
          <LinkButton
            className={`ltr ${styles.navigate_screener}`}
            variant="link"
            icon={
              <>
                <ArrowLeft className="only-mobile" size={20} />
                <ArrowLeft2 className="only-desktop" size={20} />
              </>
            }
            size="medium"
            href={navigateTo.fundScreener}
          >
            <span className="btn-back-text">{t('returnToScreener')}</span>
          </LinkButton>
        }
        tabFooter={ListFundsCompare}
        tabFooterAction={() => setShowAddFundModal(true)}
        customHead={
          <ListFundsCompareMobile
            fundsInfo={fundsInfo}
            handleRemoveFund={handleRemoveFund}
            setShowAddFundModal={setShowAddFundModal}
          />
        }
        // hideMinimizeButton
      >
        <FullScreen
          id="fullscreen_wrapper"
          className={styles.content_full_screen}
          isFullScreen={isFullScreen}
          // ref={fullScreenRef}
        >
          <Navigator
            handleToggleFullScreen={handleToggleFullScreen}
            type={type}
            title={
              compareTypeItems.find(
                (c) => c.type.toString() === type?.toString()
              )?.title ?? ''
            }
            goBack={() => handleChangeCompareTypeWithLoop('backward')}
            goForward={() => handleChangeCompareTypeWithLoop('forward')}
            openCompareTab={() => setShowCompareTypes((s) => !s)}
            showCompareTypes={showCompareTypes}
          />
          {showCompareTypes ? (
            <CompareTypes
              items={CompareTypeItems}
              onClick={handleChangeCompareType}
              onClose={() => setShowCompareTypes(false)}
            />
          ) : showEmptyCompare ? (
            <EmptyListWithAction
              text={t('pleaseSelectAtleastOneFund')}
              onClick={() => setShowAddFundModal(true)}
              actionText={t('chooseFund')}
              actionIcon={<AddSquare color="var(--textBtn)" />}
            />
          ) : (
            <FiltersContext.Provider
              value={{
                filter,
                setFilter,
              }}
            >
              <div className={styles.wrapperCharts}>
                {type?.toString() ===
                CompareType.screenerInfo.toString() ? null : (
                  <AuthOverlay
                    styles={{ zIndex: 12, minHeight: '80dvh', border: 'unset' }}
                  />
                )}
                <div
                  className={mergeClass(
                    [isFullScreen, styles.fullScreen_scroll],
                    'vertical-scroll-bar'
                  )}
                >
                  {(() => {
                    if (type != null)
                      switch (type.toString()) {
                        case CompareType.returns.toString():
                          return <ReturnsTrend />;
                        case CompareType.operation.toString():
                          return <Returns />;
                        case CompareType.profitSharing.toString():
                          return <ProfitSharing />;
                        case CompareType.assetComposition.toString():
                          return <AssetComposition />;
                        case CompareType.topIndustries.toString():
                          return <TopFiveIndustries />;
                        case CompareType.bubble.toString():
                          return <ClosingPriceBubble />;
                        case CompareType.netCashFlow.toString():
                          return <NetCashFlow />;
                        case CompareType.cancellationStatisticalNavDifference.toString():
                          return <NavCancellationStatisticalDiff />;
                        case CompareType.leverageFactor.toString():
                          return <LeverageRatio />;
                        case CompareType.netAssetValue.toString():
                          return <NetAssetValue />;
                        default:
                          return <Screener />;
                      }
                  })()}
                </div>
              </div>
            </FiltersContext.Provider>
          )}
          {showAddFundModal ? (
            <FundSearchModal
              open={showAddFundModal}
              onClose={() => setShowAddFundModal(false)}
              onOutsideClose={() => setShowAddFundModal(false)}
            />
          ) : null}
        </FullScreen>
      </SidebarWrapper>
    </Context.Provider>
  );
};
export default Compare;
