import { navigateTo } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import { Setting4 } from 'iconsax-react';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import { ScreenerTypeEnum, TStrategy } from 'modules/Shared/Models/Screener2';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, TabButtons } from 'react-kod';
import FiltersButton from '../FiltersButton';
import StrategiesButton from '../StrategiesButton';
import styles from 'public/styles/app/shared/screener/actions.mobile/index.module.scss';
const SettingsModal = dynamic(() => import('./SettingsModal'), {
  ssr: false,
});
interface IActionsProps {
  strategies: TStrategy[];
  hasCompare: boolean;
  filtersModalIsOpen: boolean;
  toggleFiltersModal: (isOpen: boolean) => void;
}
const Actions = (props: IActionsProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const [isSettingsOpen, toggleSettings] = useState(false);
  const { type, compareInfo, toggleCompare } = useContext(ScreenerContext);
  const handleToggleCompare = () => {
    toggleCompare();
  };
  const handleChangeScreener = (key: string) => {
    router.push(
      key === ScreenerTypeEnum.mutualScreener
        ? navigateTo.fundScreener
        : navigateTo.fundScreenerEtf
    );
  };
  return (
    <>
      {(type === ScreenerTypeEnum.mutualScreener ||
        type === ScreenerTypeEnum.etfScreener) && (
        <div className={styles.screenerSwitcher}>
          <TabButtons
            activeKey={type}
            onChange={handleChangeScreener}
            variant="pill"
            size="large"
            className={styles.tabs}
            tabs={[
              {
                key: 'mutual-screener',
                text: t('mutual'),
              },
              {
                key: 'etf-screener',
                text: `${t('etf')} (ETF)`,
              },
            ]}
            id="screener-switcher"
          ></TabButtons>
        </div>
      )}
      <div
        id="screener-actions"
        className={`${styles.actions} horizontal-scroll-bar`}
      >
        <FiltersButton
          forMobile={true}
          filtersModalIsOpen={props.filtersModalIsOpen}
          toggleFiltersModal={props.toggleFiltersModal}
        />
        <Button
          data-testid="btn-toggle-settings"
          variant="secondary"
          className={mergeClass(styles.settingsBtn)}
          ariaLabel={t('settings')}
          onClick={() => toggleSettings(true)}
          id="btn-settings-toggle"
        >
          <Setting4 size={16} />
          {t('settings')}
        </Button>
        {!!props.strategies?.length && <StrategiesButton />}
        {props.hasCompare && (
          <Button
            data-testid="btn-toggle-compare"
            variant={compareInfo ? 'solid' : 'secondary'}
            className={mergeClass(styles.compareBtn, [
              !!compareInfo,
              styles.active,
            ])}
            ariaLabel={t('toggleCompare')}
            onClick={handleToggleCompare}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                d="M5.667 3.333h-2a2 2 0 0 0-2 2v5.333a2 2 0 0 0 2 2h2M10.333 12.667h2a2 2 0 0 0 2-2V5.334a2 2 0 0 0-2-2h-2M8.167 1.833v12.333"
              ></path>
            </svg>
            {t('compare')}
          </Button>
        )}
      </div>
      {isSettingsOpen && (
        <SettingsModal onClose={() => toggleSettings(false)} />
      )}
    </>
  );
};
export default Actions;
