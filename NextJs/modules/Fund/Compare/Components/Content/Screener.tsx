import { mergeClass } from 'helpers/utils/string';
import CustomAgGrid2 from 'modules/Shared/Components/CustomAgGrid2';
import ShareIcon from 'modules/Shared/Components/Icons/ShareIcon';
import useShareUrl from 'modules/Shared/Hooks/useShareUrl';
import styles from 'public/styles/app/fund/compare/screener.module.scss';
import { useTranslation } from 'react-i18next';
import { Button, Spinner, TabButtons } from 'react-kod';
import useScreener from '../../Hooks/useScreener';

const Screener = () => {
  const {
    records,
    activeGroupId,
    defaultColumns,
    tabs,
    components,
    getRowHeight,
    onCellMouseOver,
    onCellMouseOut,
    setActiveGroup,
    onGridReady,
  } = useScreener();
  const { t } = useTranslation();
  const share = useShareUrl();
  return (
    <>
      <div className={styles.groupsWrapper}>
        <TabButtons
          variant={'pill'}
          mobileVariant="ink-bar"
          className={styles.groups}
          activeKey={activeGroupId}
          onChange={setActiveGroup}
          tabs={tabs}
          size="medium"
        />

        <Button
          icon={<ShareIcon />}
          className={mergeClass(styles.shareBtn, 'only-desktop')}
          variant="ghost"
          onClick={() => share(t('fundsCompare'))}
          ariaLabel={t('share')}
        ></Button>
      </div>
      <CustomAgGrid2
        className={styles.grid}
        loadingOverlayComponent={() => <Spinner />}
        columnDefs={defaultColumns.current}
        rowData={records}
        onGridReady={onGridReady}
        components={components}
        getRowHeight={getRowHeight}
        onCellMouseOver={onCellMouseOver}
        onCellMouseOut={onCellMouseOut}
        domLayout={'autoHeight'}
        disableAuthOverlay={activeGroupId === '1'}
      />
    </>
  );
};
export default Screener;
