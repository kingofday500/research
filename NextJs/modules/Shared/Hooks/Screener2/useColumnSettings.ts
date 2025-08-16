import SharedContext from 'modules/Shared/Context';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import { TColumnInfo, TGroup } from 'modules/Shared/Models/Screener2';
import { ChangeEvent, useContext, useMemo, useState } from 'react';
import useUpdateColumnGroup from './useUpdateColumnGroup';
const useColumnSettings = () => {
  const { title, activeGroup, columnsInfo, handleUpdateGroupColumns } =
    useContext(ScreenerContext);
  const [currentGroup, updateCurrentGroup] = useState(activeGroup?.current);
  const { auth, setAuthModalInfo } = useContext(SharedContext);
  const [searchText, setSearchText] = useState('');
  const { loading, handeUpdate } = useUpdateColumnGroup();
  const onSearch = (e: any) => {
    const { value } = e.target;
    setSearchText(value);
  };
  const firstLoadSelectedColumns: TColumnInfo[] = useMemo(
    () =>
      currentGroup?.columnInfoIds.reduce<TColumnInfo[]>(
        (acc: TColumnInfo[], id): TColumnInfo[] => {
          let col = columnsInfo.find((x) => x.id === id);
          if (col) return [...acc, col];
          else return acc;
        },
        []
      ) ?? [],
    [currentGroup]
  );
  const selectedColumns = columnsInfo
    .filter((c) => currentGroup?.columnInfoIds.includes(c.id as number))
    .map((c) => c.id);
  const handleCheckBox = (e: ChangeEvent<HTMLInputElement>, id: number) => {
    const chk = e.target.checked;
    const cols = currentGroup?.columnInfoIds ?? [];
    let updatedGroup = {
      ...activeGroup?.current,
      title: currentGroup?.title,
      defaultColumnGroupId:
        currentGroup?.type === 'user' ? undefined : currentGroup?.id,
      columnInfoIds: chk
        ? [
            ...cols.filter((_, idx) => idx !== cols.length - 1),
            id,
            cols[cols.length - 1],
          ]
        : currentGroup?.columnInfoIds.filter((x) => x !== id),
    } as TGroup;
    if (activeGroup?.current) activeGroup.current = updatedGroup;
    updateCurrentGroup(updatedGroup);
    handleUpdateGroupColumns(updatedGroup);
    handeUpdate(updatedGroup);
  };

  return {
    title,
    searchText,
    firstLoadSelectedColumns,
    auth,
    selectedColumns,
    setAuthModalInfo,
    onSearch,
    handleCheckBox,
    loading
  };
};
export default useColumnSettings;
