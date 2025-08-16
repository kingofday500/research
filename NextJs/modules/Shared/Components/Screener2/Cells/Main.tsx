import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import useApi from 'modules/Shared/Hooks/useApi';
import {
  ScreenerTypeEnum,
  TSearchTextSetter,
} from 'modules/Shared/Models/Screener2';
import { useCallback, useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from 'react-kod';
import MainCell from '../../Cells/MainCell';
interface IMainProps {
  record: any;
  rowKey: string;
  value: string;
  secondText?: string | null;
  textInParentheses?: string | null;
  nickName?: string | null;
  pageUrl?: string | null;
  icon?: string | null;
  status?: string | null;
  color?: string | null;
  iconAlt: string;
  isSelectable?: boolean;
  ignoreSecondTextInSearch?: boolean;
  mainCellSearchTextSubscribe?: (
    key: string,
    setter: TSearchTextSetter
  ) => void;
  mainCellSearchTextUnsubscribe?: (key: string) => void;
  [key: string]: any;
}
const Main = ({
  record,
  rowKey,
  ignoreSecondTextInSearch,
  iconAlt,
  value,
  secondText,
  nickName,
  textInParentheses,
  pageUrl,
  icon,
  status,
  color,
  mainCellSearchTextSubscribe,
  mainCellSearchTextUnsubscribe,
  ...rest
}: IMainProps) => {
  const {
    type,
    compareItems,
    compareInfo,
    activeGroup,
    filters,
    watchListApiAddress,
    setCompareItems,
    executeGroupFilters,
  } = useContext(ScreenerContext);
  const toast = useToast();
  const { t } = useTranslation();
  const recordId = record[rowKey];
  const isUserGroup = activeGroup?.current.type === 'user';
  const [updateWatchList] = useApi({
    isSso: true,
  });
  const isSelected = useMemo(
    () => compareItems.some((x) => x[rowKey] === recordId),
    [compareItems]
  );
  const afterSelect = useCallback(
    (selected: boolean) => {
      if (selected) {
        const limit = compareInfo?.rowSelectLimit ?? 0;
        if (compareItems.length >= limit) {
          toast.warning({
            message: t('cantCompareMoreThanXItem', { x: limit }),
          });
        } else {
          setCompareItems((s) => [...s, record]);
        }
      } else {
        setCompareItems((s) => s.filter((x) => x[rowKey] !== recordId));
      }
    },
    [compareItems, compareInfo, recordId]
  );
  const handleStar = async () => {
    let group = activeGroup?.current!;
    group.entityIds = group.entityIds?.filter((id) => id !== recordId);
    executeGroupFilters(group, filters);
    toast.success({
      title: t('xItemBeenRemoved', {
        item: type === ScreenerTypeEnum.stockScreener ? t('stock') : t('fund'),
      }),
    });
    if (watchListApiAddress)
      await updateWatchList.put(watchListApiAddress, group);
  };
  return (
    <MainCell
      recordId={recordId}
      className="screener-main-cell"
      textInParentheses={textInParentheses??undefined}
      mainText={nickName || value || ''}
      secondText={secondText??undefined}
      href={pageUrl??undefined}
      iconSrc={icon??undefined}
      lockedTitle={status??undefined}
      iconAlt={iconAlt}
      ignoreSecondTextInSearch={ignoreSecondTextInSearch}
      star={
        isUserGroup
          ? {
              toggle: handleStar,
              isStarred: true,
              notStarredTooltip: t('removeFromWatchList'),
              starredTooltip: t('addToWatchList'),
            }
          : undefined
      }
      subscribeForSeacrh={mainCellSearchTextSubscribe}
      removeSubscribeForSearch={mainCellSearchTextUnsubscribe}
      toggleSelect={compareInfo ? afterSelect : undefined}
      color={color??undefined}
      selected={isSelected}
      data-screener-record={recordId}
      {...rest}
    />
  );
};
export default Main;
