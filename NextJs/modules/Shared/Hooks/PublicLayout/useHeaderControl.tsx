import generalSetting from 'config/api/realData/generalSetting.json';
import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import {
  navigateTo,
  navigateToFundCompare,
  navigateToMarketOverview,
} from 'config/routes';
import {
  ArchiveBox,
  Chart1,
  LogoutCurve,
  Moon,
  Note1,
  RulerPen,
  Setting2,
  Sun,
  User,
} from 'iconsax-react';
import sharedContext from 'modules/Shared/Context';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/public-layout/header/responsive.module.scss';
import { useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { useTranslation } from 'react-i18next';
import { Switch } from 'react-kod';
import CustomImage from '../../Components/CustomImage';
import useIsBodyScrolled from '../useIsBodyScrolled';
type HeaderControlState = {
  activeMenuKeys: string[];
  drawerIsOpen: boolean;
};
export enum HeaderControlActionType {
  toggleDrawer,
  setActiveMenu,
}
type HeaderControlAction =
  | { type: HeaderControlActionType.toggleDrawer; payload?: boolean }
  | { type: HeaderControlActionType.setActiveMenu; payload: string[] };
const reducer = (
  state: HeaderControlState,
  action: HeaderControlAction
): HeaderControlState => {
  switch (action.type) {
    case HeaderControlActionType.toggleDrawer:
      return { ...state, drawerIsOpen: action.payload ?? !state.drawerIsOpen };
    case HeaderControlActionType.setActiveMenu:
      return { ...state, activeMenuKeys: action.payload };
    default:
      return state;
  }
};
const useHeaderControl = () => {
  const router = useRouter();
  const sharedCtx = useContext(sharedContext);
  const { t } = useTranslation();
  const isBodyScrolled = useIsBodyScrolled();
  const handleSwitchTheme = () => {
    sharedCtx.setTheme();
  };
  const mainMenus = useMemo(
    () => [
      {
        key: 'stocks',
        id: 1,
        label: t('stocks'),
        icon: <Chart1 size={18} color="var(--purple)" />,
        children: [
          {
            id: 10,
            key: 'marketOverview_stock',
            label: t('stockView'),
            href: navigateTo.marketOverview,
          },
          {
            id: 11,
            key: 'stockScreener',
            label: t('stockScreenerOrWatch'),
            href: navigateTo.stockScreener,
          },
        ],
      },
      {
        key: 'fund',
        id: 2,
        label: t('fund'),
        icon: <ArchiveBox size={18} color="var(--turquise)" />,
        children: [
          {
            id: 20,
            key: 'marketOverview_fund',
            label: t('fundView'),
            href: navigateToMarketOverview({ marketTab: 'funds' }),
          },
          // {
          //   id: 21,
          //   key: 'landing',
          //   label: t('investmentFunds'),
          //   href: navigateTo.fundScreenerLanding,
          // },
          {
            id: 22,
            key: 'fundScreener',
            label: t('mutualFundScreener'),
            href: navigateTo.fundScreener,
          },
          {
            id: 23,
            key: 'fundScreenerEtf',
            label: t('etfFundScreener'),
            href: navigateTo.fundScreenerEtf,
          },
          {
            id: 24,
            key: 'fundCompare',
            label: `${t('compare')} ${t('funds')}`,
            href: navigateToFundCompare('', ['14010078924', '14004856587']),
          },
        ],
      },
      {
        key: 'option',
        id: 3,
        label: t('option'),
        icon: <ArchiveBox size={18} color="var(--turquise)" />,
        children: [
          {
            id: 30,
            key: 'optionMarketMap',
            label: t('optionMarketMap'),
            // href: navigateToMarketOverview({ marketTab: 'option' }),
          },
          {
            id: 31,
            key: 'optionMarketOverview',
            label: t('optionView'),
            href: navigateToMarketOverview({ marketTab: 'option' }),
          },
          {
            id: 32,
            key: 'optionScreener',
            label: t('optionScreener'),
            href: navigateTo.optionScreener,
          },
        ],
      },
      {
        key: 'industry',
        id: 4,
        disabled: true,
        label: t('industry'),
        icon: <Setting2 size={18} color={'var(--orange)'} />,
      },
      {
        key: 'tools',
        id: 5,
        label: t('tools'),
        icon: <RulerPen size={18} color="var(--blue)" />,
        children: [
          {
            id: 51,
            key: 'marketMap',
            label: t('marketMap'),
            href: navigateTo.marketMap,
          },
          {
            id: 52,
            key: 'techTools',
            label: t('technicalAnalysisTool'),
            href: navigateTo.technicalTools,
          },
        ],
      },
      {
        key: 'agah',
        label: t('agah'),
        id: 6,
        icon: (
          <CustomImage
            width={18}
            height={18}
            src="/img/mini_logo.svg"
            alt="logo"
          />
        ),
        children: [
          {
            id: 61,
            key: 'aboutAgah',
            label: t('aboutAgah'),
            href: generalSetting.agahBroker.hyperLinks[0].href,
          },
          {
            id: 62,
            key: 'contactToAgah',
            label: t('contactToAgah'),
            href: generalSetting.agahBroker.hyperLinks[1].href,
          },
          {
            id: 63,
            key: 'agahBrokerageBranches',
            label: t('agahBrokerageBranches'),
            href: generalSetting.agahBroker.hyperLinks[3].href,
          },
        ],
      },
    ],
    []
  );
  const userMenus = useMemo(() => {
    const menus = [
      {
        key: '1',
        label: t('myProfile'),
        href: 'https://my.agah.com/profile/user-info',
        icon: <User size={20} />,
      } as {
        key: string;
        href: string;
        label: JSX.Element;
        icon: JSX.Element;
      },
      {
        key: '3',
        label: (
          <div className={styles.toggle_theme}>
            <span>
              {t(
                sharedCtx.theme === 'light'
                  ? 'darkBachgroundColor'
                  : 'lightBachgroundColor'
              )}
            </span>
            <span>
              <Switch
                disabled={!isFeatureConfirmed(featuresEnum.dark_mode)}
                id="1"
                checked={sharedCtx.theme === 'dark'}
                onChange={handleSwitchTheme}
              />
            </span>
          </div>
        ),
        icon:
          sharedCtx.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />,
        disabled: !isFeatureConfirmed(featuresEnum.dark_mode),
      },
      {
        key: 'logout',
        color: 'var(--red)',
        label: <div className="w-100 red">{t('exit')}</div>,
        icon: (
          <LogoutCurve className="logOut_icon" color={'var(--red)'} size={20} />
        ),
      },
    ];
    menus.unshift({
      key: '2',
      href: navigateTo.myNotes,
      label: t('myNotes'),
      icon: <Note1 size={20} color={'var(--icon)'} />,
    } as {
      key: string;
      href: string;
      label: JSX.Element;
      icon: JSX.Element;
      disabled: boolean;
    });

    return menus;
  }, [sharedCtx.auth, sharedCtx.theme]);
  const [state, dispatch] = useReducer(reducer, {
    activeMenuKeys: [],
    drawerIsOpen: false,
  });
  const toggleDrawer = useCallback((isOpen?: boolean) => {
    dispatch({ type: HeaderControlActionType.toggleDrawer, payload: isOpen });
  }, []);
  const setActiveMenu = useCallback((keys: string[]) => {
    dispatch({ type: HeaderControlActionType.setActiveMenu, payload: keys });
  }, []);
  const handleMenu = (url: string) => {
    let keys: string[] = [];
    for (let m of mainMenus) {
      if (m.children) {
        let child = m.children.find(
          (x) => x.href && url.toLowerCase() === x.href.toLowerCase()
        );
        if (child) {
          keys = [m.key, child.key];
          //openKeys = [m.key];
          break;
        }
      }
    }
    //setOpenKeys(openKeys);
    setActiveMenu(keys);
    toggleDrawer(false);
  };
  const handleUserMenuClick = async (key: string) => {
    switch (key) {
      case 'logout':
        toggleDrawer(false);
        await sharedCtx.logout();
        break;
      case '1':
        window.open(navigateTo.myNotes, '_self');
        break;
      default:
        break;
    }
  };
  const openSearchModal = () => {
    sharedCtx.toggleSearchModal(true);
  };
  useEffect(() => {
    router.events.on('routeChangeComplete', (url) => {
      handleMenu(url);
      sharedCtx.toggleSearchModal(false);
    });
    handleMenu(window.location.pathname);
    //document.addEventListener('keydown', handleKeyDown, false);
  }, []);
  return {
    state,
    isSearchModalOpen: sharedCtx.isSearchModalOpen,
    mainMenus,
    userMenus,
    isLogedIn: !!sharedCtx.auth,
    openSearchModal,
    handleUserMenuClick,
    toggleDrawer,
    setActiveMenu,
    openChat: sharedCtx.openChat,
    goftinoIsReady: sharedCtx.goftinoIsReady,
    headerStyleScrollHomePage: router.pathname === '/' && !isBodyScrolled,
  };
};
export default useHeaderControl;
