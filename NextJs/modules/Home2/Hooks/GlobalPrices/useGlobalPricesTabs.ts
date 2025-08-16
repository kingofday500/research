import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { IGlobalPrices } from '../../Models';

interface UseGlobalPricesTabsProps {
    data: IGlobalPrices | null;
    query: { type?: string; code?: string };

}

export const useGlobalPricesTabs = ({ data, query }: UseGlobalPricesTabsProps) => {
    const { t } = useTranslation();

    const tabs = useMemo(
        () => [
            {
                tabKey: 'currencies',
                tabTitle: t('currency'),
                data: data?.currencies || [],
                baseCurrency: 'baseCurrency',
            },
            {
                tabKey: 'coins',
                tabTitle: t('gold'),
                data: data?.coins || [],
                baseCurrency: 'baseCurrency',
            },
            {
                tabKey: 'metals',
                tabTitle: t('expensiveMetals'),
                data: data?.metals || [],
                baseCurrency: 'dollar',
            },
            {
                tabKey: 'baseMetals',
                tabTitle: t('baseMetals'),
                data: data?.baseMetals || [],
                baseCurrency: 'dollar',
            },
            {
                tabKey: 'energies',
                tabTitle: t('energies'),
                data: data?.energies || [],
                baseCurrency: 'dollar',
            },
            {
                tabKey: 'cryptos',
                tabTitle: t('cryptos'),
                data: data?.cryptos || [],
                baseCurrency: 'dollar',
            },
        ],
        [data, t]
    );
    const selectedTab = useMemo(
        () => tabs.find((t) => t.tabKey === query.type),
        [tabs, query.type]
    );
    const selectedData = useMemo(
        () => selectedTab?.data.find((item) => item.code === query.code),
        [selectedTab, query.code]
    );
    const { activeTab, onTabChange } = useTabsChangeQS('globalPriceTab', tabs[0].tabKey);

    return { tabs, activeTab, onTabChange, selectedTab, selectedData };
};