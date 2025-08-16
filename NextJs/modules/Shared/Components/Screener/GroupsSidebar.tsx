import { navigateTo } from 'config/routes';
import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import useManageQueryParams from 'modules/Shared/Hooks/useManageQueryParams';
import useShareUrl from 'modules/Shared/Hooks/useShareUrl';
import {
  ScreenerTypeEnum,
  TPreDefinedValue,
} from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/screener/groups-sidebar.module.scss';
import { useContext, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Switch, useToast } from 'react-kod';
import ShareIcon from '../Icons/ShareIcon';
interface IGroupSidebar {
  executeEtfFilter: (showEtf: boolean, newFilters: TPreDefinedValue[]) => void;
}
const GroupsSidebar = (props: IGroupSidebar) => {
  const etfToastIsOpen = useRef(false);
  const {
    title,
    filters,
    type,
    toggleToShowEtf,
    executeToggleGrouping,
    executeStopForbiddenFilter,
  } = useContext(ScreenerContext);
  const { queryState, addQueryParams } = useManageQueryParams<{
    includeEtf: boolean;
    includeStoppedForbidden: boolean;
    includeAgahGroup: boolean;
  }>();
  // console.log(queryState,showAgah);
  const { auth, setAuthModalInfo } = useContext(SharedContext);
  const toast = useToast();
  const { t } = useTranslation();
  const share = useShareUrl();
  const handleToggleEtf = async (checked: boolean) => {
    props.executeEtfFilter(checked, filters);
    addQueryParams({ includeEtf: checked });
    if (checked && !etfToastIsOpen.current) {
      etfToastIsOpen.current = true;
      toast.info({
        title: t('attention'),
        onClose: () => (etfToastIsOpen.current = false),
        message: (
          <span
            dangerouslySetInnerHTML={{
              __html: t('forUsingEtfGotToEtfScreener', {
                url: navigateTo.fundScreenerEtf,
              }),
            }}
          ></span>
        ),
      });
    }
  };
  const handleStoppedForbiddenChange = (checked: boolean) => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    addQueryParams({ includeStoppedForbidden: checked });
    // toggleStoppedForbidden(checked);
    executeStopForbiddenFilter(checked, filters);
  };
  const handleAgah = (checked: boolean) => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    addQueryParams({ includeAgahGroup: checked });
    executeToggleGrouping(checked, filters);
  };
  useEffect(() => {
    toggleToShowEtf!.current = (statusToggle) => {
      addQueryParams({ includeEtf: statusToggle });
    };
    executeStopForbiddenFilter(queryState.includeStoppedForbidden, filters);
    executeToggleGrouping(
      queryState.includeAgahGroup ?? true,
      filters
    );
  }, []);

  return (
    <div className={styles.groupsSidebar}>
      <div className={styles.switches}>
        {(() => {
          switch (type) {
            case ScreenerTypeEnum.stockScreener:
              return (
                <Switch
                  className={styles.swatchScreener}
                  label={t('stoppedForbiddenStocks')}
                  checked={queryState.includeStoppedForbidden ?? false}
                  onChange={handleStoppedForbiddenChange}
                  data-testid="forbidden-stop-switch"
                />
              );
            case ScreenerTypeEnum.mutualScreener:
              return (
                <>
                  <div
                    id="switch-etf-toggle"
                    className={styles.wrapperSwitchEtf}
                  >
                    <Switch
                      // className={styles.etfSwitch}
                      label="ETF"
                      checked={queryState.includeEtf ?? true}
                      onChange={handleToggleEtf}
                      data-testid="toggle-etf"
                    />
                  </div>
                  {/* <EtfToggleSwitch filters={filters} executeEtfFilter={props.executeEtfFilter}/> */}
                  <span className={styles.pipe}>|</span>
                  <Switch
                    className={styles.swatchScreener}
                    label={t('agahGrouping')}
                    checked={queryState.includeAgahGroup ?? true}
                    onChange={handleAgah}
                    data-testid="agah-grouping"
                  />
                </>
              );
            case ScreenerTypeEnum.etfScreener:
              return (
                <Switch
                  className={styles.swatchScreener}
                  label={t('agahGrouping')}
                  checked={queryState.includeAgahGroup ?? true}
                  onChange={handleAgah}
                  data-testid="agah-grouping"
                />
              );

            default:
              return <></>;
          }
        })()}
      </div>
      <Button
        className={styles.shareBtn}
        variant="ghost"
        onClick={() => share(title)}
      >
        <ShareIcon />
      </Button>
    </div>
  );
};
export default GroupsSidebar;
