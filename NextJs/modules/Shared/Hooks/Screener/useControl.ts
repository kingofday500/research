import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { ITopFilterItem, TCompareInfo } from 'modules/Shared/Models/Screener';
import { useLayoutEffect, useRef, useState } from 'react';
const useControl = (props: { compareInfo?: TCompareInfo }) => {
  const toggleToShowEtf = useRef<(show: boolean) => void>(() => {});
  const updateTopFilters = useRef<(items: ITopFilterItem[]) => void>(() => {});
  const [compareItems, setCompareItems] = useState<any[]>([]);
  const [isStarModalOpen, toggleStarModal] = useState(false);
  const [info, toggleCompare] = useState<TCompareInfo>();
  const [filtersModalIsOpen, toggleFiltersModal] = useState(false);
  const handleToggleCompare = () => {
    if (info) {
      toggleCompare(undefined);
      setCompareItems([]);
    } else {
      toggleCompare(props.compareInfo);
    }
  };
  useLayoutEffect(() => {
    toggleCompare(detectingIsMobile() ? undefined : props.compareInfo);
  }, []);
  return {
    compareInfo: info,
    compareItems,
    setCompareItems,
    toggleCompare: handleToggleCompare,
    isStarModalOpen,
    toggleStarModal,
    toggleToShowEtf,
    filtersModalIsOpen,
    toggleFiltersModal,
    updateTopFilters,
  };
};
export default useControl;
