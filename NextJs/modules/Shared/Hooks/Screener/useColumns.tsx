import { ColDef, GridApi, IRowNode } from 'ag-grid-community';
import config from 'config';
import { convertToDateTime } from 'helpers/utils/date';
import isNan from 'helpers/utils/isNan';
import { KeyValue } from 'modules/Shared/Models';
import {
  DataTypeEnum,
  ScreenerTypeEnum,
  TColumn,
  TGroup,
  TSearchTextSetter,
} from 'modules/Shared/Models/Screener';
import { useRouter } from 'next/router';
import {
  MutableRefObject,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import useCellRenderer from './useCellRenderer';
import useGetMainCellInfo from './useGetMainCellInfo2';
interface IUseBaseInfo {
  columns: TColumn[];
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
    let result: TColumn[] =
      (props.isBot
        ? props.columns.filter(
            (x) =>
              x.dataType !== DataTypeEnum.None &&
              x.dataType !== DataTypeEnum.DonutChart &&
              x.dataType !== DataTypeEnum.PriceAndPercent &&
              x.dataType !== DataTypeEnum.PercentAndPrice &&
              x.dataType !== DataTypeEnum.LastDataUpdate &&
              x.dataType !== DataTypeEnum.Multiline &&
              x.dataType !== DataTypeEnum.ProgressBar &&
              x.dataType !== DataTypeEnum.RedGreen
          )
        : group?.columns
            .reduce((acc: TColumn[], id) => {
              let col = props.columns.find((c) => c.id === id);
              if (!col) return acc;
              else return [...acc, col];
            }, [])
            .sort((a, b) => {
              if (a.dataType === DataTypeEnum.BuyUrl) return 1;
              else if (b.dataType === DataTypeEnum.BuyUrl) return -1;
              else if (a.dataType === DataTypeEnum.LastDataUpdate) return 1;
              else if (b.dataType === DataTypeEnum.LastDataUpdate) return -1;
              else return 0;
            })) ?? [];
    return result.map((x) => {
      const isPinned = !isMobile
        ? [DataTypeEnum.Main, DataTypeEnum.Secondry].includes(
            x?.dataType ?? DataTypeEnum.None
          )
        : DataTypeEnum.Main === x?.dataType;
      const minWidth =
        isMobile && x?.dataType === DataTypeEnum.Main ? 200 : x.minWidth;
      return {
        headerName: x?.title ?? '',
        field: x?.name,
        sortable: [
          DataTypeEnum.Main,
          DataTypeEnum.Multiline,
          DataTypeEnum.BuyUrl,
          DataTypeEnum.Main,
        ].includes(x?.dataType)
          ? false
          : true,
        suppressSizeToFit:
          x?.dataType === DataTypeEnum.Main ||
          x?.dataType === DataTypeEnum.Secondry ||
          x?.dataType === DataTypeEnum.Multiline,
        headerComponentParams: {
          ...x,
          pushEventProp: x.pushEventProp
            ? `${x.pushEventProp?.charAt(0)?.toLowerCase()}${x.pushEventProp.slice(1)}`
            : x.pushEventProp,
        },
        hide: x?.dataType === DataTypeEnum.None,
        cellRenderer: cellRenderer(x),
        minWidth: minWidth ?? 100,
        maxWidth: x.maxWidth,
        flex: isMobile?undefined:1,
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
          switch (x?.dataType) {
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
              const aNickNameIdx = aNickname?.value?.toLowerCase().indexOf(txt);
              const bNickNameIdx = bNickname?.value?.toLowerCase().indexOf(txt);
              if (
                aNickname &&
                aNickname?.value &&
                aNickname?.value?.toLowerCase() === txt
              ) {
                return -1;
              } else if (
                bNickname &&
                bNickname?.value &&
                bNickname?.value?.toLowerCase() === txt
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
                aTextInParentheses.value &&
                aTextInParentheses.value.toLowerCase() === txt
              ) {
                return -1;
              } else if (
                bTextInParentheses &&
                bTextInParentheses.value &&
                bTextInParentheses.value.toLowerCase() === txt
              ) {
                return 1;
              }
              if (
                aTextInParentheses &&
                aTextInParentheses.value &&
                ~aTextInParentheses.value.toLowerCase().indexOf(txt)
              ) {
                return -1;
              } else if (
                bTextInParentheses &&
                bTextInParentheses.value &&
                ~bTextInParentheses.value.toLowerCase().indexOf(txt)
              ) {
                return 1;
              } else if (~aInfo?.value?.toLowerCase().indexOf(txt)) {
                return -1;
              } else if (~bInfo?.value?.toLowerCase().indexOf(txt)) {
                return 1;
              } else if (
                !props.ignoreSecondTextInSearch &&
                aSecondText &&
                aSecondText.value &&
                ~aSecondText.value.toLowerCase().indexOf(txt)
              ) {
                return -1;
              } else if (
                !props.ignoreSecondTextInSearch &&
                bSecondText &&
                bSecondText.value &&
                ~bSecondText.value.toLowerCase().indexOf(txt)
              ) {
                return 1;
              } else return 0;
            case DataTypeEnum.Identifier:
              eqValueA = x.data
                ? (x.data as KeyValue[]).find((x) => x.Key === valueA)?.Value
                : '';
              eqValueB = x.data
                ? (x.data as KeyValue[]).find((x) => x.Key === valueB)?.Value
                : '';
              const indentifierSortHnadler = sortNullValueHandler(
                eqValueA,
                eqValueB,
                isDescending
              );
              if (indentifierSortHnadler) return indentifierSortHnadler;
              return eqValueA.localeCompare(eqValueB, 'fa');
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
              eqValueA = x.data.find(
                (x: any) => x.Key === valueA.toString()
              )?.Value;
              eqValueB = x.data.find(
                (x: any) => x.Key === valueB.toString()
              )?.Value;
              const secondaryNullSortHandler = sortNullValueHandler(
                eqValueA,
                eqValueB,
                isDescending
              );
              if (secondaryNullSortHandler) return secondaryNullSortHandler;
              return eqValueA.localeCompare(eqValueB, 'fa');
            case DataTypeEnum.RedGreenWithSuffix:
              const suffixCol = props.columns.find(
                (c) => c.id === x.dataTypeParams?.[0]
              );
              if (suffixCol) {
                const aSuffix =
                  nodeA.data[suffixCol.name as keyof typeof nodeA.data];
                //const aSuffixText = (suffixCol.data as KeyValue[]).find((x) => x.Key === aSuffix)?.Value;
                const bSuffix =
                  nodeB.data[suffixCol.name as keyof typeof nodeB.data];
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
  const getMainCellInfo = useGetMainCellInfo(props.columns, props.rowKey);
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
