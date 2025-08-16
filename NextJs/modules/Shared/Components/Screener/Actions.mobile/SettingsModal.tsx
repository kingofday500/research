import { navigateTo } from 'config/routes';
import { Setting4 } from 'iconsax-react';
import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import useColumnSettings from 'modules/Shared/Hooks/Screener/useColumnSettings';
import useShareUrl from 'modules/Shared/Hooks/useShareUrl';
import {
  DataTypeEnum,
  ScreenerTypeEnum,
} from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/screener/actions.mobile/settings.module.scss';
import { useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Button,
  Checkbox,
  Divider,
  Input,
  Modal,
  Switch,
  useToast,
} from 'react-kod';
import SearchIcon from '../../Icons/SearchIcon';
import ShareIcon from '../../Icons/ShareIcon';
interface ISettingsModalProps {
  onClose: () => void;
}
const SettingsModal = (props: ISettingsModalProps) => {
  const { t } = useTranslation();
  const {
    type,
    filters,
    categories,
    columns,
    excludeEtf,
    toggleToShowEtf,
    isWithoutGrouping,
    defaultActiveTopFilter,
    excludeStoppedForbiddenStocks,
    executeStopForbiddenFilter,
    executeToggleGrouping,
    executeEtfFilter,
  } = useContext(ScreenerContext);
  const [showEtf, toggleEtf] = useState(
    !!defaultActiveTopFilter || !excludeEtf?.current
  );
  const [showAgah, toggleAgah] = useState(!isWithoutGrouping?.current);
  const [showStoppedForbidden, toggleStoppedForbidden] = useState(
    !excludeStoppedForbiddenStocks?.current
  );
  const {
    title,
    searchText,
    selectedColumns,
    onSearch,
    handleCheckBox,
    firstLoadSelectedColumns,
  } = useColumnSettings();
  const share = useShareUrl();
  const etfToastIsOpen = useRef(false);
  const toast = useToast();
  const { auth, setAuthModalInfo } = useContext(SharedContext);

  const handleToggleEtf = async (checked: boolean) => {
    toggleEtf(checked);
    executeEtfFilter(checked, filters);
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
  const handleAgah = (checked: boolean) => {
    if (!auth) {
      setAuthModalInfo({
        isOpen: true,
      });
      return;
    }
    executeToggleGrouping(checked, filters);
    toggleAgah(checked);
  };
  const handleStoppedForbiddenChange = (checked: boolean) => {
    toggleStoppedForbidden(checked);
    executeStopForbiddenFilter(checked, filters);
  };
  useEffect(() => {
    toggleToShowEtf!.current = toggleEtf;
  }, []);
  return (
    <Modal
      open={true}
      onClose={props.onClose}
      title={t('settings')}
      titleIcon={<Setting4 size={22} />}
      bodyClass={styles.settings}
      footer={
        <Button
          icon={<ShareIcon color={'var(--blue)'} />}
          className={styles.shareBtn}
          variant="ghost"
          onClick={() => share(title)}
        >
          {t('share')}
        </Button>
      }
    >
      {type !== ScreenerTypeEnum.stockScreener ? (
        <>
          <Switch
            label={t('agahGrouping')}
            checked={showAgah}
            onChange={handleAgah}
          />
          {type === ScreenerTypeEnum.mutualScreener && (
            <div id="switch-etf-toggle">
              <Switch
                // className={styles.etfSwitch}
                label={t('showEtfFunds')}
                checked={showEtf}
                onChange={handleToggleEtf}
                data-testid="toggle-etf"
                
              />
              <div className={styles.switchDescription}>
                {t('showEtfFundsDescription')}
              </div>
            </div>
          )}
          <Divider />
        </>
      ) : (
        <>
          <Switch
            label={t('stoppedForbiddenStocks')}
            checked={showStoppedForbidden}
            onChange={handleStoppedForbiddenChange}
          />
          <Divider />
        </>
      )}
      <label>{t('addColumn')}</label>
      <div className={styles.columnsMenu}>
        <Input
          suffix={<SearchIcon size={16} />}
          onChange={onSearch}
          value={searchText}
          placeholder={t('search')}
        />
        <div>
          {!!firstLoadSelectedColumns?.length && (
            <ul>
              {firstLoadSelectedColumns
                ?.filter(
                  (x) =>
                    !!x &&
                    x.dataType !== DataTypeEnum.None &&
                    x.dataType !== DataTypeEnum.BuyUrl &&
                    (searchText
                      ? ~`${x.title} ${x.subTitle}`.indexOf(searchText)
                      : true)
                )
                .map((col) => (
                  <li key={col.id}>
                    <Checkbox
                      onChange={(e) => {
                        handleCheckBox(e, col.id as number);
                      }}
                      disabled={col.isFixed ?? false}
                      name={col.name}
                      checked={col.isFixed || selectedColumns?.includes(col.id)}
                    >
                      {col.title} {" "}
                      {col.unit}
                    </Checkbox>
                  </li>
                ))}
            </ul>
          )}
          {categories.map((c) => (
            <ul key={c.id}>
              {columns
                .filter(
                  (x) =>
                    x.categoryId === c.id &&
                    x.dataType !== DataTypeEnum.None &&
                    !firstLoadSelectedColumns
                      ?.map((c) => c.id)
                      .includes(x.id) &&
                    (searchText
                      ? ~`${x.title} ${x.subTitle}`.indexOf(searchText)
                      : true)
                )
                .map((col) => (
                  <li key={col.id}>
                    <Checkbox
                      onChange={(e) => {
                        handleCheckBox(e, col.id as number);
                      }}
                      disabled={col.isFixed ?? false}
                      name={col.name}
                      checked={col.isFixed || selectedColumns?.includes(col.id)}
                    >
                      {col.title} {" "}
                      {col.unit}
                    </Checkbox>
                  </li>
                ))}
            </ul>
          ))}
        </div>
      </div>
    </Modal>
  );
};
export default SettingsModal;
