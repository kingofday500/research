import { GridApi } from 'ag-grid-community';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import {
  StrategyTypeEnum,
  TGroup,
  TStrategy,
  TUserData,
} from 'modules/Shared/Models/Screener';
import {
  MutableRefObject,
  useCallback,
  useContext,
  useState
} from 'react';
interface IUseUserData {
  address?: string;
  groups: TGroup[];
  defaultGroup: TGroup;
  gridApi: MutableRefObject<GridApi<any> | null>;
  setActiveGroupColumns: (group: TGroup) => void;
}
const useUserData = (props: IUseUserData) => {
  //const colTS = useRef<NodeJS.Timeout>();
  const [loadingUserData, toggleLoading] = useState(false);
  const [userStrategies, setUserStrategies] = useState<TStrategy[]>([]);
  const [groups, setGroups] = useState<TGroup[]>(props.groups);
  const ctx = useContext(sharedContext);
  const [mutate, loading] = useApi<TUserData>({
    initLoading: !!props.address && !!ctx.auth,
    onSuccess: (data) => {
      if (data) {
        setUserStrategies(
          data.strategies.map((x) => ({ ...x, type: StrategyTypeEnum.user }))
        );
        let defaultActiveGroup: TGroup | null = null;
        let overrides = props.groups
          .filter((g) => g.type !== 'user')
          .map((g) => {
            let matchedG = data.columnGroups.find(
              (x) => x.defaultColumnGroupId === g.id
            );
            if (matchedG) {
              const overridenGroup = {
                ...g,
                columns: matchedG.columns,
              };
              if (overridenGroup.id === props.defaultGroup.id)
                defaultActiveGroup = overridenGroup;
              return overridenGroup;
            } else return g;
          });
        setGroups([
          ...overrides,
          ...data.columnGroups
            .filter((x) => !x.defaultColumnGroupId)
            .map((g) => ({ ...g, type: 'user' })),
        ] as TGroup[]);
        if (defaultActiveGroup) props.setActiveGroupColumns(defaultActiveGroup);
      }
      toggleLoading(false);
    },
    isSso: true,
  });
  const handleUpdateGroupColumns = useCallback((group: TGroup) => {
    setGroups((s) => s.map((g) => (g.id === group.id ? group : g)));
    props.setActiveGroupColumns(group);
    // if (colTS.current) clearTimeout(colTS.current);
    // colTS.current = setTimeout(() => {
    //   const $screener = document.getElementsByClassName('ag-theme-alpine')[0];
    //   const totalColumnsWidth =
    //     props.gridApi.current
    //       ?.getColumns()
    //       ?.reduce((width: number, column: any) => {
    //         return column.visible ? width + column.getActualWidth() : width;
    //       }, 0) ?? 0;
    //   if (($screener?.clientWidth ?? 0) > totalColumnsWidth) {
    //     props.gridApi.current?.sizeColumnsToFit();
    //   }
    // }, 100);
  }, []);
  const getUserData = ()=>{
    if (!ctx?.auth || !props.address) return;
    mutate.get(props.address);
  }
  // useEffect(() => {
  //   console.log("useUserData",props.gridApi.current,ctx?.auth,props.address)
  //   if (!props.gridApi.current || !ctx?.auth || !props.address) return;
  //   toggleLoading(true);

  // }, [ctx?.auth,props.gridApi.current]);
  return {
    loadingUserData: loadingUserData || loading,
    userStrategies,
    groups,
    handleUpdateGroupColumns,
    setUserStrategies,
    setGroups,
    getUserData
  };
};
export default useUserData;
