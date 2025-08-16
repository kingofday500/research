import useIsBodyScrolled from 'modules/Shared/Hooks/useIsBodyScrolled';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useCallback, useEffect } from 'react';
import { TabOptionEnum } from '../Models';
const useControl = () => {
  const isBodyScrolled = useIsBodyScrolled({
    minScroll: 10,
    hideHeaderShadowAfterScroll: true,
  });
  const { router, activeTab, onTabChange, setActiveTab } = useTabsChangeQS(
    'object',
    TabOptionEnum.stock
  );
//   useSocketRoom(rooms.stock);

  const handleActiveTab = useCallback((tab: TabOptionEnum) => {
    onTabChange(tab);
    setTimeout(() => {
      window.scrollTo({ top: 0 });
    }, 500);
  }, []);

  useEffect(() => {
    setActiveTab((router.query.object as string) ?? TabOptionEnum.stock);
  }, [router.query.object]);

  return {
    isBodyScrolled,
    activeMainTab:activeTab,
    handleActiveTab,
  };
};

export default useControl;
