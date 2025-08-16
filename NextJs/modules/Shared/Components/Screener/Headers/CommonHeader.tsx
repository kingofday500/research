import { mergeClass } from 'helpers/utils/string';
import ChevronDownIcon from 'modules/Shared/Components/Icons/ChevronDownIcon';
import ChevronUpIcon from 'modules/Shared/Components/Icons/ChevronUpIcon';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import { DataTypeEnum } from 'modules/Shared/Models/Screener';
import styles from 'public/styles/app/shared/screener/headers/common.module.scss';
import {
    MouseEvent,
    TouchEvent,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react';
const CommonHeader = (props: any) => {
  const [sort, setSort] = useState<'asc' | 'desc' | null>(null);
  const sortable = useMemo(() => {
    const isSortable = props.column?.colDef?.sortable;
    if (typeof isSortable === undefined) return true;
    return isSortable;
  }, []);
  const onSortChanged = (e?: any) => {
    e?.stopPropagation?.();
    if (props.column.isSortAscending()) setSort('asc');
    else if (props.column.isSortDescending()) setSort('desc');
    else setSort(null);
  };
  const onSortRequested = (
    event: TouchEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>
  ) => {
    if (!sortable) return;
    switch (sort) {
      case 'desc':
        props.setSort('asc', event.shiftKey);
        break;
      case 'asc':
        props.setSort('desc', event.shiftKey);
        break;
      default:
        props.setSort('desc', event.shiftKey);
        break;
    }
  };
  const getAlignment = useCallback((type: DataTypeEnum) => {
    switch (type) {
      case DataTypeEnum.DateOnly:
      case DataTypeEnum.DateTime:
      case DataTypeEnum.DateWithOffset:
      case DataTypeEnum.DonutChart:
        return styles.justifyTime;
      case DataTypeEnum.LastDataUpdate:
        return styles.justifyLastData;
      default:
        return styles.justifyLastData;
    }
  }, []);
  useEffect(() => {
    if (!sortable) return;
    props.column.addEventListener('sortChanged', onSortChanged);
    onSortChanged();
  }, []);
  return (
    <div
      className={mergeClass(
        styles.commonHeader,
        getAlignment(props.dataType),
        props.column.colId,
        props.type,
        [!!sort, sort?.toString()!],
        [!sortable, styles.noSort]
      )}
      onClick={onSortRequested}
      //onTouchStart={onSortRequested}
      role='button'
      data-col-name={props.name}
      data-testid={`tbl-col-${props.id}`}
    >
      {sort ? (
        <span className={styles.sortIcon} data-testid={"sortIcon"}>
          {sort === 'asc' ? (
            <ChevronUpIcon size={15} />
          ) : (
            <ChevronDownIcon size={15} />
          )}
        </span>
      ) : null}
      <div className={styles.name} title={props.displayName}>
        {props.displayName}
        {props.unit ? <span className={styles.unit}>{props.unit}</span> : null}
      </div>
      {props.tooltip?.trim() ? <InfoTooltip title={props.tooltip} /> : null}
    </div>
  );
};
export default CommonHeader;
