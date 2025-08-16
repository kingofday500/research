import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import context from 'modules/Fund/Compare/Context/CompareContext';
import SearchInput from 'modules/Shared/Components/SearchInput';
import SharedContext from 'modules/Shared/Context';
import useFundsList from 'modules/Shared/Hooks/useFillFundsList';
import useSearchedFundData from 'modules/Shared/Hooks/useSearchedFundData';
import styles from 'public/styles/app/fund/compare/fund-search-modal.module.scss';
import { SetStateAction, useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Spinner } from 'react-kod';
import CompareSearchResult from './Sidebar/CompareSearchResult';

const FundSearchModal = ({
  onClose,
  open,
  onOutsideClose,
}: {
  onClose: () => void;
  open: boolean;
  onOutsideClose: (value: SetStateAction<boolean>) => void;
}) => {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const ctx = useContext(context);
  const sharedCtx = useContext(SharedContext);
  const getFunds = useFundsList();
  const [searchText, setSearchText] = useState('');
  const handleChange = (value: string) => setSearchText(value);
  const handleCompareItemClick = () => {
    setSearchText('');
    onClose?.();
  };
  useEffect(() => {
    getFunds();
    if (detectingIsMobile()) return;
    inputRef.current?.focus();
  }, []);
  const searchedFundData = useSearchedFundData(
    searchText,
    sharedCtx.funds.data
  );
  return (
    <Modal
      fullscreen={detectingIsMobile()}
      className={styles['fund-search-modal']}
      open={open}
      onClose={() => onOutsideClose(false)}
    >
      <div id="fund-search-modal" data-testid="fund-search-modal">
        <SearchInput
          ref={inputRef}
          hideSearchIcon
          type="text"
          value={searchText}
          onChange={handleChange}
          placeholder={t('searchFund')}
        />
        {ctx?.fundsInfo.length! >= 5 && searchText ? (
          <span className={`red ${styles['max-funds-alert']}`}>
            {t('maximumCompareItemsReached')}
          </span>
        ) : null}
        {sharedCtx.funds.loading ? (
          <div className={styles['spinner-container']}>
            <Spinner />
          </div>
        ) : searchedFundData ? (
          <CompareSearchResult
            afterClick={handleCompareItemClick}
            data={searchedFundData}
          />
        ) : null}
      </div>
    </Modal>
  );
};

export default FundSearchModal;
