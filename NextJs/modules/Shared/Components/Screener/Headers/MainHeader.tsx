import { convertToFaText, mergeClass } from 'helpers/utils/string';
import ChevronDownIcon from 'modules/Shared/Components/Icons/ChevronDownIcon';
import ChevronUpIcon from 'modules/Shared/Components/Icons/ChevronUpIcon';
import SearchInput from 'modules/Shared/Components/SearchInput';
import { ScreenerContext } from 'modules/Shared/Context/Screener';
import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/screener/headers/main.module.scss';
import { useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
interface IMainHeaderProps {
  executeSearchTextFilter: (
    text: string,
    newFilters: TPreDefinedValue[]
  ) => void;
  [key: string]: any;
}
const MainHeader = (props: IMainHeaderProps) => {
  const { filters } = useContext(ScreenerContext);
  const [sort, setSort] = useState<'asc' | 'desc' | null>();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const onSortChanged = () => {
    if (props.column.isSortAscending()) {
      setSort('asc');
    } else if (props.column.isSortDescending()) {
      setSort('desc');
    } else {
      setSort(null);
    }
  };
  const onSearch = (value: string) => {
    setText(value);
    props.executeSearchTextFilter(convertToFaText(value) ?? '', filters);
  };
  const handleFocus = () => {
    inputRef.current?.focus();
  };
  useEffect(() => {
    props.column.addEventListener('sortChanged', onSortChanged);
    onSortChanged();
  }, []);

  return (
    <div
      className={mergeClass(styles.mainHeader, [!!sort, styles.sorted])}
      data-col-name={props.name}
    >
      {sort ? (
        <span className={styles.sortIcon}>
          {sort === 'asc' ? (
            <ChevronUpIcon size={15} />
          ) : (
            <ChevronDownIcon size={15} />
          )}
        </span>
      ) : null}
      {<span className='only-mobile'>{props.displayName}</span>}
      <div className={mergeClass(styles.searchWrapper, "only-desktop")}>
        <SearchInput
          data-testid="fs-search-input"
          className="search-box search-box-w-200"
          placeholder={t('search')}
          onChange={onSearch}
          onTouchStart={handleFocus}
          value={text}
          ref={inputRef}
        />
      </div>
    </div>
  );
};
export default MainHeader;
