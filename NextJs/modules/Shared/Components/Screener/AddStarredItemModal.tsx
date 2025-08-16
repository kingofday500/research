import { FolderAdd } from 'iconsax-react';
import useGetMainCellInfo from 'modules/Shared/Hooks/Screener/useGetMainCellInfo2';
import useApi from 'modules/Shared/Hooks/useApi';
import {
  ScreenerTypeEnum,
  TColumn,
  TGroup,
  TPreDefinedValue,
} from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/screener/add-star-item-modal.module.scss';
import {
  MutableRefObject,
  startTransition,
  useCallback,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Checkbox, Modal } from 'react-kod';
import CustomImage from '../CustomImage';
import SearchInput from '../SearchInput';
interface IAddStarredItemModal {
  close: () => void;
  data: any[];
  rowKey: string;
  searchByText: (record: any, text: string) => boolean;
  activeGroup: MutableRefObject<TGroup>;
  columns: TColumn[];
  iconAltPrefix: string;
  filters: TPreDefinedValue[];
  groupedByColumnName?: string;
  watchListApiAddress?: string;
  type: ScreenerTypeEnum;
  handleUpdateGroupColumns: (group: TGroup) => void;
  executeGroupFilters: (
    newGroup: TGroup,
    currentFilters: TPreDefinedValue[]
  ) => void;
}
const AddStarredItemModal = (props: IAddStarredItemModal) => {
  const { t } = useTranslation();
  const group = props.activeGroup.current!;
  const [searchText, setSearchText] = useState('');
  const [update, loading] = useApi<boolean>({
    isSso: true,
  });
  const getInitialItems = useCallback(() => {
    return props.data
      .filter(
        (x) =>
          x[props.rowKey] &&
          !(group.entityIds ?? []).includes(x[props.rowKey]) &&
          (props.groupedByColumnName
            ? x[props.groupedByColumnName] === 'false'
            : true)
      )
      .reduce(
        (acc, x) =>
          acc.some((a: any) => a[props.rowKey] === x[props.rowKey])
            ? acc
            : [...acc, x],
        []
      )
      .slice(0, 8);
  }, [props.data, group.entityIds]);
  const [results, setResult] = useState(getInitialItems());
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const getMainCellInfo = useGetMainCellInfo(props.columns, props.rowKey);
  const handleSearch = (text: string) => {
    setSearchText(text);
    let newResults = text
      ? props.data
        .filter((d) => props.searchByText(d, text))
        .reduce(
          (acc, x) =>
            acc.some((a: any) => a[props.rowKey] === x[props.rowKey])
              ? acc
              : [...acc, x],
          []
        )
        .slice(0, 8)
      : getInitialItems();
    startTransition(() => setResult(newResults));
  };
  const toggleSelect = (selected: boolean, id: string) => {
    setSelectedIds((s) => (selected ? [...s, id] : s.filter((x) => x !== id)));
  };
  const onConfirm = async () => {
    group.entityIds = [...(group.entityIds ?? []), ...selectedIds];
    props.executeGroupFilters(group, props.filters);
    props.handleUpdateGroupColumns(group);
    if (props.watchListApiAddress)
      await update.put(props.watchListApiAddress, group);
    props.close();
  };
  return (
    <Modal
      open={true}
      onClose={props.close}
      className={styles.addStarItemsModal}
      data-testid="addStarItemsModal"
      titleIcon={<FolderAdd />}
      title={t(
        props.type === ScreenerTypeEnum.stockScreener
          ? 'addStockToMyWatchList'
          : 'addFundToMyWatchList'
      )}
    >
      <div className={styles.searchWrapper}>
        <SearchInput
          autoFocus
          hideSearchIcon
          type="text"
          value={searchText}
          onChange={handleSearch}
          placeholder={
            props.type === ScreenerTypeEnum.stockScreener
              ? `${t('search')} ${t('stock')}`
              : t('searchFund')
          }
        />
      </div>
      <ul className={styles.results}>
        {results.map((x: any) => {
          const mainCellInfo = getMainCellInfo(x);
          const id = x[props.rowKey];
          const mainText = mainCellInfo?.nickName?.value ?? mainCellInfo?.value;
          const textInParentheses = mainCellInfo?.textInParentheses?.value;
          const title = `${mainText}${textInParentheses ? ` (${textInParentheses})` : ''}`;
          return (
            <li
              key={id}
              className={styles.result}
              onClick={() => toggleSelect(!selectedIds.includes(id), id)}
              aria-label={title}
              role="checkbox"
            >
              <Checkbox
                onChange={(e) => e.stopPropagation()}
                onClick={(e: any) => e.stopPropagation()}
                checked={selectedIds.includes(id)}
              />
              <CustomImage
                width={38}
                height={38}
                src={mainCellInfo?.icon?.value ?? '/img/no-image.webp'}
                avatar
                avatarCharacter={title}
                alt={`${props.iconAltPrefix} ${mainCellInfo?.nickName?.value ?? mainCellInfo?.value}`}
              />
              <span>{title}</span>
              {/* <MainCell
                selected={selectedIds.includes(id)}
                toggleSelect={(selected) => toggleSelect(selected, id)}
                mainText={mainCellInfo?.nickName?.value ?? mainCellInfo?.value}
                recordId={id}
                disbaleRedirect={true}
                iconSrc={mainCellInfo?.icon?.value}
                iconAlt={`${props.iconAltPrefix} ${mainCellInfo?.nickName?.value ?? mainCellInfo?.value}`}
              /> */}
            </li>
          );
        })}
      </ul>
      <div className="center">
        <Button
          className={styles.confirmBtn}
          onClick={onConfirm}
          loading={loading}
          data-testid="addStarredItem-confirm-btn"
        >
          {t('add')}
        </Button>
      </div>
    </Modal>
  );
};
export default AddStarredItemModal;
