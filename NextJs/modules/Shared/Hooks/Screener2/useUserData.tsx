import { GridApi } from 'ag-grid-community';
import sharedContext from 'modules/Shared/Context';
import useApi from 'modules/Shared/Hooks/useApi';
import {
  StrategyTypeEnum,
  TGroup,
  TStrategy,
  TUserData,
} from 'modules/Shared/Models/Screener2';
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
                columnInfoIds: matchedG.columnInfoIds,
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
  }, []);
  const getUserData = ()=>{
    if (!ctx?.auth || !props.address) return;
    mutate.get(props.address);
  }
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
