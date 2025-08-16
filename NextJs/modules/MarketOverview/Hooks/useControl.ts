import useIsBodyScrolled from 'modules/Shared/Hooks/useIsBodyScrolled';
import useSocketRoom from 'modules/Shared/Hooks/useSocketRoom';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { rooms } from 'modules/Shared/Models/WebSocket';
import { useCallback, useEffect } from 'react';
import { MarketEnum } from '../models';
const useControl = () => {
  const isBodyScrolled = useIsBodyScrolled({
    minScroll: 10,
    hideHeaderShadowAfterScroll: true,
  });
  const { router, activeTab, onTabChange, setActiveTab } = useTabsChangeQS(
    'object',
    MarketEnum.stocks
  );
  useSocketRoom(rooms.marketOverview);

  const handleActiveTab = useCallback((tab: MarketEnum) => {
    onTabChange(tab);
    setTimeout(() => {
      window.scrollTo({ top: 0 });
    }, 500);
  }, []);

  useEffect(() => {
    setActiveTab((router.query.object as string) ?? MarketEnum.stocks);
  }, [router.query.object]);

  return {
    isBodyScrolled,
    activeTab,
    handleActiveTab,
  };
};

export default useControl;
