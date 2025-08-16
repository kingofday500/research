import {
  CellMouseOutEvent,
  CellMouseOverEvent,
  ColDef,
  GridApi,
  GridReadyEvent,
  IRowNode,
  RowHeightParams,
} from 'ag-grid-community';
import config from 'config';
import { apiMaskAddresses } from 'config/api/addresses';
import { convertToDateTime } from 'helpers/utils/date';
import isNan from 'helpers/utils/isNan';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import context from 'modules/Fund/Compare/Context/CompareContext';
import CommonHeader from 'modules/Shared/Components/Screener/Headers/CommonHeader';
import useGetMainCellInfo from 'modules/Shared/Hooks/Screener/useGetMainCellInfo2';
import useApi from 'modules/Shared/Hooks/useApi';
import { KeyValue } from 'modules/Shared/Models';
import { DataTypeEnum, TColumn, TGroup } from 'modules/Shared/Models/Screener';
import { useRouter } from 'next/router';
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ITabItem } from 'react-kod';
import {
  ScreenerCompareTypeEntry,
  ScreenerCompareTypeResult,
} from '../Models/index';
import useCellRenderer from './useCellRenderer';

const useScreener = () => {
  const gridApi = useRef<GridApi | null>(null);
  //const sharedCtx = useContext(sharedContext);
  const ctx = useContext(context);
  const router = useRouter();
  const defaultColumns = useRef<ColDef[]>([]);
  const defaultRows = useRef<any[]>([]);
  const [groups, setGroups] = useState<TGroup[]>([]);
  const [activeGroup, setActiveGroup] = useState<TGroup | null>(null);
  const [callApi, loadingBaseInfo, data] = useApi<
    ScreenerCompareTypeResult,
    ScreenerCompareTypeEntry
  >({
    initLoading: true,
    mapper: (res) => {
      if (!res)
        return {
          columns: [],
          groups: [],
          records: [],
          categories: [],
          totalCount: 0,
        };
      let columnsName = res.columns.reduce(
        (acc: any, x: TColumn) => ({ ...acc, [x.id]: x.name }),
        {}
      );
      let records: any[] = [];
      for (let x of res.result) {
        let record: any = Object.keys(columnsName).reduce((acc, id) => {
          return {
            ...acc,
            [columnsName[parseInt(id)]]: x?.[id] ?? null,
          };
        }, {}) as any;
        records.push(record);
      }
      return {
        columns: res.columns,
        groups: res.groups.map((x) => ({ ...x, type: 'default' })),
        totalCount: res.totalCount,
        records,
        categories: res.categories,
      };
      //setFilteredData(forAgah.concat(forAll));
    },
  });
  const cellRenderer = useCellRenderer({
    columns: data?.columns ?? [],
    rowKey: config.fundscreenerColumns.nationalCode,
    iconAltPrefix: '',
  });
  const getColumns = useCallback(
    (columns: TColumn[], activeGroup: TGroup) => {
      let result: any[] = activeGroup.columns.reduce((acc: TColumn[], id) => {
        let col = columns.find((c) => c.id === id);
        if (!col) return acc;
        else return [...acc, col];
      }, []);
      return result.map((x) => {
        const isPinned =
          window.outerWidth > config.breakpoints.xs
            ? [DataTypeEnum.Main, DataTypeEnum.Secondry].includes(
                x?.dataType ?? DataTypeEnum.None
              )
            : false;
        return {
          headerName: x?.title ?? undefined,
          field: x?.name,
          sortable: x?.dataType === DataTypeEnum.Multiline ? false : true,
          suppressSizeToFit:
            x?.dataType === DataTypeEnum.Main ||
            x?.dataType === DataTypeEnum.Secondry ||
            x?.dataType === DataTypeEnum.Multiline,
          headerComponentParams: x,
          hide: x?.dataType === DataTypeEnum.None,
          flex:
            x?.dataType === DataTypeEnum.Main ||
            x?.dataType === DataTypeEnum.Secondry ||
            x?.dataType === DataTypeEnum.Multiline ||
            x?.dataType === DataTypeEnum.LastDataUpdate
              ? 1
              : undefined,
          minWidth: x.minWidth ?? 80,
          maxWidth: x.maxWidth ?? undefined,
          comparator: (
            valueA: any,
            valueB: any,
            nodeA: IRowNode,
            nodeB: IRowNode,
            isDescending: boolean
          ) => {
            if (!nodeA || !nodeA.data || !nodeB || !nodeB.data) {
              return 0;
            }
            let eqValueA, eqValueB;
            switch (x?.dataType) {
              case DataTypeEnum.Main:
                const aInfo = getMainCellInfo(nodeA.data);
                const bInfo = getMainCellInfo(nodeB.data);
                return (aInfo?.value as string).localeCompare(
                  bInfo?.value,
                  'fa'
                );

              case DataTypeEnum.Identifier:
              case DataTypeEnum.IdentifierRedGreen:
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
                return !eqValueA || !eqValueB
                  ? 0
                  : eqValueA > eqValueB
                    ? 1
                    : -1;
              case DataTypeEnum.Secondry:
                const secondaryNullSortHandler = sortNullValueHandler(
                  valueA,
                  valueB,
                  isDescending
                );
                if (secondaryNullSortHandler) return secondaryNullSortHandler;
                return valueA.localeCompare(valueB, 'fa');
              case DataTypeEnum.RedGreenWithSuffix:
                const suffixCol = data?.columns.find(
                  (c) => c.id === x.dataTypeParams[0]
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
          filter: false,
          lockPosition: isPinned ? 'left' : undefined,
          pinned: isPinned ? 'right' : null,
          cellRenderer: cellRenderer(x),
        } as ColDef<any>;
      });
    },
    [data?.columns]
  );
  // const [getUserColumnGroups, loadingUserGroups, userGroups] = useApi<Group[]>({
  //   initLoading: !!sharedCtx.auth,
  //   isSso: true,
  //   onSuccess:(res)=>{
  //     setGroups(s=>[...s.filter(x=>x.type!=="user"),...res!]);
  //   }
  // });
  const getMainCellInfo = useGetMainCellInfo(
    data?.columns ?? [],
    config.fundscreenerColumns.nationalCode
  );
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
  const handleSetActiveGroup = useCallback(
    (newGroupId: string) => {
      const group = groups.find((x) => x.id.toString() === newGroupId)!;
      setActiveGroup(group);
      gridApi.current?.setGridOption(
        'columnDefs',
        getColumns(data?.columns!, group)
      );
      gridApi.current?.resetRowHeights();
    },
    [groups]
  );
  const onGridReady = useCallback((e: GridReadyEvent) => {
    gridApi.current = e.api;
  }, []);
  const tabs = useMemo(
    () =>
      groups.map((g) => ({
        key: g.id.toString(),
        text: g.title,
        ...g,
      })) as ITabItem[],
    [groups]
  );
  const components = useMemo(() => {
    return {
      agColumnHeader: (headerProps: any) => <CommonHeader {...headerProps} />,
    };
  }, []);
  const getRowHeight = useCallback((params: RowHeightParams<any, any>) => {
    if (!params.data[config.fundscreenerColumns.nationalCode]) return 28;
    const cols = params.api.getColumnDefs();
    let multiCols = cols
      ?.filter((x) => {
        const c = x as any;
        return (
          c.headerComponentParams.dataType === DataTypeEnum.Multiline &&
          params.data &&
          params.data[config.fundscreenerColumns.nationalCode]
        );
      })
      .map((x) => {
        if (!params.data) return [];
        const value = params.data[
          (x as any).headerComponentParams.name as keyof typeof params.data
        ] as string;
        if (!value) return [];
        return value.split(',');
      })
      .map((x) =>
        x.reduce(
          (acc: number, line: string) => acc + Math.ceil(line.length / 21),
          0
        )
      );
    if (multiCols?.length) {
      const max = Math.max(...multiCols) * 18 + 20;
      return max > 120 ? max : 120;
    } else return 50;
  }, []);
  const onCellMouseOver = useCallback((params: CellMouseOverEvent) => {
    const $elm = document.getElementById(
      `buy-url-${
        params.data
          ? params.data[
              config.fundscreenerColumns
                .nationalCode as keyof typeof params.data
            ]
          : ''
      }`
    );
    if ($elm) $elm.style.visibility = 'visible';
  }, []);
  const onCellMouseOut = useCallback((params: CellMouseOutEvent) => {
    const $elm = document.getElementById(
      `buy-url-${
        params.data
          ? params.data[
              config.fundscreenerColumns
                .nationalCode as keyof typeof params.data
            ]
          : ''
      }`
    );
    if ($elm) $elm.style.visibility = 'hidden';
    //events.onCellMouseOut?.(params);
  }, []);
  // useEffect(() => {
  //   if (sharedCtx.auth)
  //     getUserColumnGroups.get(apiMaskAddresses.fundUserColumnGroup);
  //   else if (userGroups?.some((x) => x.type === 'user'))
  //     setGroups(
  //       (s) =>[...s.filter((g) => g.type !== 'user') ?? []]
  //     );
  // }, [sharedCtx.auth]);
  useEffect(() => {
    if (!ctx?.fundsInfo.length) return;
    gridApi.current?.showLoadingOverlay();
    callApi.get(
      `${apiMaskAddresses.fundCompareScreener}?${convertArrayToQueryString(ctx?.fundsInfo, 'nationalCode')}`,
      {
        cachingLifeTimeInSeconds: 600,
      }
    );
  }, [router.query.nationalCode, ctx?.fundsInfo]);
  useEffect(() => {
    if (!data) return;
    if (!defaultColumns.current.length) {
      const group = data?.groups?.[0]!;
      defaultColumns.current = getColumns(data?.columns!, group);
      gridApi?.current?.setGridOption('columnDefs', defaultColumns.current);
      gridApi.current?.setGridOption('rowData', (data as any).records);
      defaultRows.current = (data as any).records;
      setActiveGroup(group);
      setGroups(data?.groups!);
    } else {
      //gridApi?.current?.setGridOption('columnDefs', getColumns(data?.columns!, group));
      gridApi.current?.setGridOption('rowData', (data as any).records);
    }
    gridApi.current?.hideOverlay();
  }, [data]);
  return {
    tabs,
    activeGroupId: activeGroup?.id.toString() ?? '',
    records: (data as any)?.records,
    defaultColumns,
    components,
    getRowHeight,
    onCellMouseOver,
    onCellMouseOut,
    setActiveGroup: handleSetActiveGroup,
    onGridReady,
  };
};
export default useScreener;
