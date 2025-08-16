import { ColDef, GridApi, IRowNode } from 'ag-grid-community';
import config from 'config';
import { convertToDateTime } from 'helpers/utils/date';
import isNan from 'helpers/utils/isNan';
import { TSearchTextSetter } from 'modules/Shared/Models/Screener2';
import { useRouter } from 'next/router';
import {
  MutableRefObject,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import useCellRenderer from './useCellRenderer';
import {
  DataTypeEnum,
  ScreenerTypeEnum,
  TColumnInfo,
  TGroup,
} from 'modules/Shared/Models/Screener2';
import useGetMainCellInfo from './useGetMainCellInfo';
interface IUseBaseInfo {
  columns: string[];
  columnsInfo: TColumnInfo[];
  groups: TGroup[];
  groupedByColumnName?: string;
  selectRowLimit?: number;
  ignoreSecondTextInSearch?: boolean;
  rowKey: string;
  iconAltPrefix: string;
  searchTextRef: MutableRefObject<string>;
  gridApi: MutableRefObject<GridApi<any> | null>;
  isBot?: boolean;
  type: ScreenerTypeEnum;
  mainCellSearchTextSubscribe: (key: string, setter: TSearchTextSetter) => void;
  mainCellSearchTextUnsubscribe: (key: string) => void;
}
const useColumns = (props: IUseBaseInfo) => {
  const router = useRouter();
  const [loading, toggleLoading] = useState(true);
  const cellRenderer = useCellRenderer({
    columns: props.columns,
    columnsInfo: props.columnsInfo,
    groups: props.groups,
    rowKey: props.rowKey,
    iconAltPrefix: props.iconAltPrefix,
    ignoreSecondTextInSearch: props.ignoreSecondTextInSearch,
    groupedByColumnName: props.groupedByColumnName,
    type: props.type,
    mainCellSearchTextSubscribe: props.mainCellSearchTextSubscribe,
    mainCellSearchTextUnsubscribe: props.mainCellSearchTextUnsubscribe,
  });
  const defaultSort = useMemo(() => {
    const sortColId = router.query.sortColId;
    const sort = router.query.sort;
    return sortColId && sort
      ? {
          sortColId: sortColId as string,
          sort: sort as string,
        }
      : null;
  }, []);
  const getColumns = useCallback((group?: TGroup): ColDef[] => {
    const isMobile = !props.isBot && window.outerWidth < config.breakpoints.xl;
    let result: TColumnInfo[] =
      (props.isBot
        ? props.columnsInfo.filter(
            (x) =>
              x.type !== DataTypeEnum.None &&
              x.type !== DataTypeEnum.DonutChart &&
              x.type !== DataTypeEnum.PriceAndPercent &&
              x.type !== DataTypeEnum.PercentAndPrice &&
              x.type !== DataTypeEnum.LastDataUpdate &&
              x.type !== DataTypeEnum.Multiline &&
              x.type !== DataTypeEnum.ProgressBar &&
              x.type !== DataTypeEnum.RedGreen
          )
        : group?.columnInfoIds
            .reduce((acc: TColumnInfo[], id) => {
              let col = props.columnsInfo.find((c) => c.id === id);
              if (!col) return acc;
              else return [...acc, col];
            }, [])
            .sort((a, b) => {
              if (a.type === DataTypeEnum.BuyUrl) return 1;
              else if (b.type === DataTypeEnum.BuyUrl) return -1;
              else if (a.type === DataTypeEnum.LastDataUpdate) return 1;
              else if (b.type === DataTypeEnum.LastDataUpdate) return -1;
              else return 0;
            })) ?? [];
    return result.map((x) => {
      const isPinned = !isMobile
        ? [DataTypeEnum.Main, DataTypeEnum.Secondry].includes(
            x?.type ?? DataTypeEnum.None
          )
        : DataTypeEnum.Main === x?.type;
      const minWidth =
        isMobile && x?.type === DataTypeEnum.Main ? 200 : x.minWidth;
      return {
        headerName: x?.title ?? '',
        field: x?.relatedData[0],
        sortable: [
          DataTypeEnum.Main,
          DataTypeEnum.Multiline,
          DataTypeEnum.BuyUrl,
          DataTypeEnum.Main,
        ].includes(x?.type)
          ? false
          : true,
        suppressSizeToFit:
          x?.type === DataTypeEnum.Main ||
          x?.type === DataTypeEnum.Secondry ||
          x?.type === DataTypeEnum.Multiline,
        headerComponentParams: x,
        hide: x?.type === DataTypeEnum.None,
        cellRenderer: cellRenderer(x),
        minWidth: minWidth ?? 100,
        flex: isMobile ? undefined : 1,
        comparator: (
          valueA: any,
          valueB: any,
          nodeA: IRowNode,
          nodeB: IRowNode,
          isDescending: boolean
        ) => {
          if (
            !nodeA ||
            !nodeA.data ||
            !nodeA.data[props.rowKey as keyof typeof nodeA.data] ||
            !nodeB ||
            !nodeB.data ||
            !nodeB.data[props.rowKey as keyof typeof nodeB.data] ||
            (props.groupedByColumnName
              ? nodeA.data[props.groupedByColumnName] !==
                nodeB.data[props.groupedByColumnName]
              : false)
          ) {
            return 0;
          }
          let eqValueA, eqValueB;
          switch (x?.type) {
            case DataTypeEnum.Main:
              const aInfo = getMainCellInfo(nodeA.data);
              const bInfo = getMainCellInfo(nodeB.data);
              const txt = props.searchTextRef.current.toLowerCase();
              if (!txt) return 0;
              const aTextInParentheses = aInfo?.textInParentheses;
              const aSecondText = aInfo?.secondText;
              const bTextInParentheses = bInfo?.textInParentheses;
              const bSecondText = bInfo?.secondText;
              const aNickname = aInfo?.nickName;
              const bNickname = bInfo?.nickName;
              const aNickNameIdx = aNickname?.toLowerCase().indexOf(txt);
              const bNickNameIdx = bNickname?.toLowerCase().indexOf(txt);
              if (aNickname && aNickname && aNickname?.toLowerCase() === txt) {
                return -1;
              } else if (
                bNickname &&
                bNickname &&
                bNickname?.toLowerCase() === txt
              ) {
                return 1;
              } else if (
                typeof aNickNameIdx !== 'undefined' &&
                aNickNameIdx === 0
              ) {
                return -1;
              } else if (
                typeof bNickNameIdx !== 'undefined' &&
                bNickNameIdx === 0
              ) {
                return 1;
              } else if (typeof aNickNameIdx !== 'undefined' && ~aNickNameIdx) {
                return -1;
              } else if (typeof bNickNameIdx !== 'undefined' && ~bNickNameIdx) {
                return 1;
              } else if (
                aTextInParentheses &&
                aTextInParentheses &&
                aTextInParentheses.toLowerCase() === txt
              ) {
                return -1;
              } else if (
                bTextInParentheses &&
                bTextInParentheses &&
                bTextInParentheses.toLowerCase() === txt
              ) {
                return 1;
              }
              if (
                aTextInParentheses &&
                aTextInParentheses &&
                ~aTextInParentheses.toLowerCase().indexOf(txt)
              ) {
                return -1;
              } else if (
                bTextInParentheses &&
                bTextInParentheses &&
                ~bTextInParentheses.toLowerCase().indexOf(txt)
              ) {
                return 1;
              } else if (
                aInfo?.value &&
                ~aInfo?.value?.toLowerCase().indexOf(txt)
              ) {
                return -1;
              } else if (
                bInfo?.value &&
                ~bInfo?.value?.toLowerCase().indexOf(txt)
              ) {
                return 1;
              } else if (
                !props.ignoreSecondTextInSearch &&
                aSecondText &&
                aSecondText &&
                ~aSecondText.toLowerCase().indexOf(txt)
              ) {
                return -1;
              } else if (
                !props.ignoreSecondTextInSearch &&
                bSecondText &&
                bSecondText &&
                ~bSecondText.toLowerCase().indexOf(txt)
              ) {
                return 1;
              } else return 0;
            // case DataTypeEnum.Identifier:
            //   eqValueA = x.data
            //     ? (x.data as KeyValue[]).find((x) => x.Key === valueA)?.Value
            //     : '';
            //   eqValueB = x.data
            //     ? (x.data as KeyValue[]).find((x) => x.Key === valueB)?.Value
            //     : '';
            //   const indentifierSortHnadler = sortNullValueHandler(
            //     eqValueA,
            //     eqValueB,
            //     isDescending
            //   );
            //   if (indentifierSortHnadler) return indentifierSortHnadler;
            //   return eqValueA.localeCompare(eqValueB, 'fa');
            case DataTypeEnum.DateTime:
            case DataTypeEnum.LastDataUpdate:
              eqValueA = new Date(valueA);
              eqValueB = new Date(valueB);
              const dateSortHnadler = sortNullValueHandler(
                eqValueA,
                eqValueB,
                isDescending
              );
              if (dateSortHnadler) return dateSortHnadler;
              return eqValueA.getTime() > eqValueB.getTime() ? 1 : -1;
            case DataTypeEnum.DateOnly:
              eqValueA = convertToDateTime(valueA)?.getTime();
              eqValueB = convertToDateTime(valueB)?.getTime();
              const dateOnlySortHnadler = sortNullValueHandler(
                eqValueA,
                eqValueB,
                isDescending
              );
              if (dateOnlySortHnadler) return dateOnlySortHnadler;
              return !eqValueA || !eqValueB ? 0 : eqValueA > eqValueB ? 1 : -1;
            case DataTypeEnum.Secondry:
              eqValueA = valueA;
              eqValueB = valueB;
              const secondaryNullSortHandler = sortNullValueHandler(
                eqValueA,
                eqValueB,
                isDescending
              );
              if (secondaryNullSortHandler) return secondaryNullSortHandler;
              return eqValueA.localeCompare(eqValueB, 'fa');
            case DataTypeEnum.RedGreenWithSuffix:
              const suffixColName = x.relatedData[1];
              if (suffixColName) {
                const aSuffix =
                  nodeA.data[suffixColName as keyof typeof nodeA.data];
                //const aSuffixText = (suffixCol.data as KeyValue[]).find((x) => x.Key === aSuffix)?.Value;
                const bSuffix =
                  nodeB.data[suffixColName as keyof typeof nodeB.data];
                //const bSuffixText = (suffixCol.data as KeyValue[]).find((x) => x.Key === bSuffix)?.Value;
                if (aSuffix !== bSuffix) {
                  const suffixCompare = (aSuffix as string).localeCompare(
                    bSuffix as string
                  );
                  return isDescending ? suffixCompare : suffixCompare;
                }
              }
              return !isDescending
                ? Math.abs(valueB) - Math.abs(valueA)
                : Math.abs(valueA) - Math.abs(valueB);
            default:
              const nullSortHandler = sortNullValueHandler(
                valueA,
                valueB,
                isDescending
              );
              if (nullSortHandler) return nullSortHandler;
              if (x.isSortAbsolute && !isNan(valueA) && !isNan(valueB)) {
                return Math.abs(valueA) > Math.abs(valueB) ? 1 : -1;
              }
              return valueA > valueB ? 1 : -1;
          }
        },
        filter: true,
        lockPosition: isPinned ? 'left' : undefined,
        pinned: isPinned ? 'right' : null,
        suppressMovable: true,
        sort:
          defaultSort && defaultSort.sortColId === x.id.toString()
            ? defaultSort.sort
            : undefined,
      } as ColDef<any>;
    });
  }, []);
  const [defaultColumns, setDefaultColumns] = useState<ColDef<any, any>[]>(
    props.isBot ? getColumns() : []
  );
  const getMainCellInfo = useGetMainCellInfo(props.columnsInfo, props.rowKey);
  const defaultGroup = useMemo(() => {
    const id = router.query.groupId as string;
    if (!id) return props.groups[0];
    const group = props.groups?.find(
      (x) => x.id === (isNan(id) ? id : parseInt(id))
    );
    return group ?? props.groups[0];
  }, []);
  const sortNullValueHandler = useCallback(
    (valueA: any, valueB: any, isDescending: boolean): number | undefined => {
      if (typeof valueA === 'undefined' || valueA === null)
        return isDescending ? -1 : 1;
      else if (typeof valueB === 'undefined' || valueB === null)
        return isDescending ? 1 : -1;
      if (valueA === valueB) return 0;
    },
    []
  );
  const setActiveGroupColumns = useCallback((group: TGroup) => {
    const cols = getColumns(group);
    props.gridApi.current?.setGridOption('columnDefs', cols);
    props.gridApi.current?.resetRowHeights();
  }, []);
  useEffect(() => {
    if (!props.isBot) setDefaultColumns(getColumns(defaultGroup));
    toggleLoading(false);
  }, []);
  return {
    loading,
    defaultGroup,
    defaultColumns,
    setActiveGroupColumns,
    getColumns,
  };
};
export default useColumns;
