import { AddSquare, Filter } from 'iconsax-react';
import { ScreenerContext } from 'modules/Shared/Context/Screener2';
import { ScreenerTypeEnum } from 'modules/Shared/Models/Screener2';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import EmptyListWithAction from '../EmptyListWithAction';
const EmptyTable = ({
  toggleFiltersModal,
}: {
  toggleFiltersModal: (isOpen: boolean) => void;
}) => {
  const { activeGroup, type, toggleStarModal } = useContext(ScreenerContext);
  const { t } = useTranslation();
  const toggleAddStarItemModal = () => {
    toggleStarModal(true);
  };
  const isUserGroup = activeGroup?.current.type === 'user';
  return (
    <EmptyListWithAction
      text={t(isUserGroup ? 'addXToYourWatchList' : 'noSearchResultFound', {
        type: type === ScreenerTypeEnum.stockScreener ? t('stock') : t('fund'),
      })}
      onClick={
        isUserGroup ? toggleAddStarItemModal : () => toggleFiltersModal(true)
      }
      actionIcon={
        isUserGroup ? (
          <AddSquare color={'var(--textBtn)'} />
        ) : (
          <Filter size={18} color={'var(--textBtn)'} />
        )
      }
      actionText={t(isUserGroup ? 'add' : 'changeFilters')}
    />
  );
};
export default EmptyTable;
