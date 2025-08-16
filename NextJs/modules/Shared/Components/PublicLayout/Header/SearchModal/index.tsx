import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import CloseIcon from 'modules/Shared/Components/Icons/ClosedIcon';
import ResultContainer from 'modules/Shared/Components/PublicLayout/Header/SearchModal/ResultContainer';
import ResultContainerMobile from 'modules/Shared/Components/PublicLayout/Header/SearchModal/ResultContainer.mobile';
import useApi from 'modules/Shared/Hooks/useApi';
import useFillFundsList from 'modules/Shared/Hooks/useFillFundsList';
import useFillIndustryList from 'modules/Shared/Hooks/useFillIndustryList';
import useFillOptionList from 'modules/Shared/Hooks/useFillOptionList';
import useFillStocksList from 'modules/Shared/Hooks/useFillStocksList';
import useLockBodyScroll from 'modules/Shared/Hooks/useLockBodyScroll';
import styles from 'public/styles/app/public-layout/header/search-modal.module.scss';
import { useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SharedContext from '../../../../Context/index';
import SearchInput from '../../../SearchInput';
import { Data } from './ResultSection';

interface Props {
  open: boolean;
  onClose: () => void;
}
const SearchModal = ({ open, onClose }: Props) => {
  const { t } = useTranslation();

  const sharedCtx = useContext(SharedContext);
  const [getNews, newsLoading, newsResult] = useApi<Data[]>();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [searchText, setSearchText] = useState('');

  useLockBodyScroll(open);
  // const [getItems, loading, res] = useApi<SearchResult[]>();
  const getFunds = useFillFundsList();
  const getStocks = useFillStocksList();
  const getIndustry = useFillIndustryList();
  const getOption= useFillOptionList();
  const onSearch = (value: string) => {
    setSearchText(value);
  };

  useEffect(() => {
    getStocks();
    getFunds();
    getIndustry();
    getOption();
  }, []);
  useEffect(() => {
    inputRef.current?.focus();
  }, [
    sharedCtx.funds.loading ||
      sharedCtx.stocks.loading ||
      sharedCtx.industry?.loading,
  ]);

  return (
    <div
      className={styles['site-search-modal']}
    // open={open}
    // onClose={onClose}
    // fullscreen
    >
      <div id="search-modal">
        <div className={styles.searchModalWrapper}>
          <SearchInput
            value={searchText}
            disabled={sharedCtx.funds.loading || sharedCtx.stocks.loading || sharedCtx.industry?.loading}
            iconSize={20}
            // autoFocus
            placeholder={t('search')}
            onChange={onSearch}
            ref={inputRef}
          />
          {/* <input autoFocus/> */}
          <div onClick={onClose} className={styles.close_icon}>
            <CloseIcon size={24} />
          </div>
        </div>
        {detectingIsMobile() ? (
          <ResultContainerMobile
            newsData={newsResult ?? []}
            newsLoading={newsLoading}
            searchTXT={searchText}
          />
        ) : (
          <ResultContainer
            newsData={newsResult ?? []}
            newsLoading={newsLoading}
            searchTXT={searchText}
          />
        )}
      </div>
    </div>
  );
};
export default SearchModal;
