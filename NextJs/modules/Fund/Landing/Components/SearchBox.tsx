import { convertToPageUrl, mergeClass, shortText } from 'helpers/utils/string';
import ComingSoon from 'modules/Shared/Components/ComingSoon';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import SearchIcon from 'modules/Shared/Components/Icons/SearchIcon';
import ListItem from 'modules/Shared/Components/ListItem';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import {
  default as SharedContext,
} from 'modules/Shared/Context';
import useFillFundsList from 'modules/Shared/Hooks/useFillFundsList';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useSearchedFundData from 'modules/Shared/Hooks/useSearchedFundData';
import styles from 'public/styles/app/fund/landing/search-box.module.scss';
import { useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Input, Spinner } from 'react-kod';
const SearchBox = () => {
  const { t } = useTranslation();
  const sharedCtx = useContext(SharedContext);
  const inputRef = useRef<any>();
  const [statusComingSoonModal, setOpenComingSoonModal] = useState(false);
  const getFunds = useFillFundsList();
  const searchBoxRef = useRef<any>();
  const manageAlt = useManegeAltImage('fund');
  const [isSearchBoxOpen, setOpenSearchBox] = useState(false);
  const { ref } = useIntersectionObserver({
    defaultStatus: true,
    callback(entry) {
      if (!entry.isIntersecting) {
        setOpenSearchBox(false);
        inputRef.current.children[0].children[0].children[0].blur();
      }
    },
  });
  const [searchText, setSearchText] = useState('');
  const onSearch = (e: any) => setSearchText(e.target.value);

  const searchedFundData = useSearchedFundData(
    searchText,
    sharedCtx.funds.data
  );

  const toggleModalComingSoon = () => {
    setOpenComingSoonModal((prev) => !prev);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (inputRef.current.contains(e.target as Node)) {
        setOpenSearchBox(true);
      } else {
        setOpenSearchBox(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [inputRef]);
  useEffect(() => {
    if (isSearchBoxOpen) getFunds();
  }, [isSearchBoxOpen]);
  return (
    <div className={styles.fund_landing_search} ref={ref}>
      <div ref={inputRef}>
        <Input
          suffix={<SearchIcon size={16} />}
          placeholder={'نام صندوق مورد نظر خود را جستجو کنید'}
          onChange={onSearch}
        />
      </div>
      {isSearchBoxOpen && (
        <div ref={searchBoxRef}>
          <Card>
            <li className={styles.head}>
              <span>{t('fundName')}</span>
              <span>{t('fundType')}</span>
              <span>{t('investmentType')}</span>
            </li>
            <ListItem
              className={mergeClass(styles.list, 'vertical-scroll-bar')}
              data={sharedCtx.funds.loading ? [] : (searchedFundData ?? [])}
              renderItem={(item, idx) => {
                if (sharedCtx.funds.loading) {
                  return <Spinner key="spinner" />;
                }

                const Element = item.isComingSoon ? 'div' : CustomLink;

                return (
                  <Element
                    key={idx}
                    className={styles.row_list}
                    target={'_self'}
                    onClick={
                      item.isComingSoon ? toggleModalComingSoon : undefined
                    }
                    href={convertToPageUrl(item.pageUrl) ?? '#'}
                  >
                    <span className={styles.list_items}>
                      <CustomImage
                        avatar
                        size="small"
                        src={item.icon}
                        width={24}
                        height={24}
                        alt={manageAlt(item.nickName, item.name)}
                      />
                      <span className={styles.fund_name}>
                        <ManageNameFund fundData={item} />
                      </span>
                    </span>
                    <span className={styles.list_items} title={item.fundType}>
                      {shortText(item.fundType, 25)}
                    </span>
                    <span className={styles.list_items}>
                      {item.isEtf ? t('tradableETF') : t('mutual')}
                    </span>
                  </Element>
                );
              }}
            />
          </Card>
        </div>
      )}
      <ComingSoon
        modalMode
        statusOpen={statusComingSoonModal}
        handleClose={toggleModalComingSoon}
      />
    </div>
  );
};

export default SearchBox;
