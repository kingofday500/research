import { getQueryStrings } from 'helpers/utils/queryString';
import { useRouter } from 'next/router';
import { useMemo, useState } from 'react';

const useTabsChangeQS = (key: string, defaultTab?: string) => {
  const router = useRouter();
  const defaultActiveTab = useMemo(() => {
    let tab = router.query[key];
    return tab ? ((tab ?? '') as string) : (defaultTab ?? '');
  }, [router.query[key]]);
  const [activeTab, setActiveTab] = useState(defaultActiveTab);

  const onTabChange = (tab: string) => {
    const qs = getQueryStrings();
    router.replace(
      {
        pathname: router.pathname,
        query: {
          ...router.query,
          ...qs,
          [key]: tab,
        },
      },
      undefined,
      { shallow: true }
    );
    setActiveTab(tab);
  };

  return {
    router,
    onTabChange,
    setActiveTab,
    activeTab,
  };
};
export default useTabsChangeQS;
