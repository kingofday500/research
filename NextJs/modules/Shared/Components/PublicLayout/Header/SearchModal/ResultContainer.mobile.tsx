import ArchiveIcon from 'modules/Shared/Components/Icons/ArchiveIcon';
import LayersIcon from 'modules/Shared/Components/Icons/LayersIcon';
import RssIcon from 'modules/Shared/Components/Icons/RssIcon';
import SettingIcon from 'modules/Shared/Components/Icons/SettingIcon';
import StatusUpIcon from 'modules/Shared/Components/Icons/StatusUpIcon';
import ResultBadge from 'modules/Shared/Components/PublicLayout/Header/SearchModal/ResultBadge';
import ResultSection, {
  Data,
} from 'modules/Shared/Components/PublicLayout/Header/SearchModal/ResultSection';
import useSearchedFundData from 'modules/Shared/Hooks/useSearchedFundData';
import useSearchedIndustryData from 'modules/Shared/Hooks/useSearchedIndustryData';
import useSearchedOptionData from 'modules/Shared/Hooks/useSearchedOptionData';
import useSearchedStockData from 'modules/Shared/Hooks/useSearchedStockData';
import styles from 'public/styles/app/public-layout/header/search-modal.module.scss';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs } from 'react-kod';
import sharedContext from '../../../../Context/index';

interface Props {
  searchTXT: string;
  newsData: Data[];
  newsLoading: boolean;
}

const ResultContainerMobile = ({ searchTXT, newsData, newsLoading }: Props) => {
  const [activeTab, setActiveTab] = useState('stocks');
  const sharedCtx = useContext(sharedContext);
  const { t } = useTranslation();
  const handleChangeTab = (key: string) => setActiveTab(key);

  const searchedStockData = useSearchedStockData(
    searchTXT,
    sharedCtx.stocks.data
  );

  const searchedFundData = useSearchedFundData(searchTXT, sharedCtx.funds.data);
  const searchedIndustryData = useSearchedIndustryData(
    searchTXT,
    sharedCtx.industry.data
  );

  const searchedOptionData = useSearchedOptionData(
    searchTXT,
    sharedCtx.option.data
  );

  return (
    <div className={styles['tab-result']}>
      <Tabs activeTab={activeTab} onChange={(key) => handleChangeTab(key)}>
        <Tab
          key="stocks"
          tabKey="stocks"
          title={
            <span className={styles['tab-title-wrapper']}>
              <span>{t('stocks')}</span>
              <ResultBadge
                loading={sharedCtx.stocks.loading}
                searchedData={searchedStockData}
                searchText={searchTXT}
              />
            </span>
          }
          icon={<LayersIcon size={14} />}
        >
          <ResultSection
            data={searchedStockData ?? []}
            title={t('stocks')}
            type="stock"
            loading={sharedCtx.stocks.loading}
            icon={<LayersIcon />}
            // afterRedirect={afterRedirect}
          />
        </Tab>
        <Tab
          key="fund"
          tabKey="fund"
          title={
            <span className={styles['tab-title-wrapper']}>
              <span>{t('fund')}</span>
              <ResultBadge
                loading={sharedCtx.funds.loading}
                searchedData={searchedFundData}
                searchText={searchTXT}
              />
            </span>
          }
          icon={<ArchiveIcon size={14} />}
        >
          <ResultSection
            data={searchedFundData ?? []}
            title={t('fund')}
            type="fund"
            loading={sharedCtx.funds.loading}
            icon={<ArchiveIcon />}
            // afterRedirect={afterRedirect}
          />
        </Tab>
        <Tab
          key="industry"
          tabKey="industry"
          title={
            <span className={styles['tab-title-wrapper']}>
              <span>{t('industry')}</span>
              <ResultBadge
                loading={sharedCtx.industry.loading}
                searchedData={searchedIndustryData}
                searchText={searchTXT}
              />
            </span>
          }
          icon={<SettingIcon size={14} />}
        >
          <ResultSection
            data={searchedIndustryData ?? []}
            title={t('industry')}
            type="industry"
            loading={sharedCtx.industry.loading}
            icon={<SettingIcon />}
          />
        </Tab>
        <Tab
          key="option"
          tabKey="option"
          title={
            <span className={styles['tab-title-wrapper']}>
              <span>{t('option')}</span>
              <ResultBadge
                loading={sharedCtx.option.loading}
                searchedData={searchedOptionData}
                searchText={searchTXT}
              />
            </span>
          }
          icon={<StatusUpIcon size={14} />}
        >
          <ResultSection
            data={searchedOptionData ?? []}
            title={t('option')}
            type="option"
            loading={sharedCtx.option.loading}
            icon={<StatusUpIcon />}
            // afterRedirect={afterRedirect}
          />
        </Tab>
        <Tab
          key="newsAndAnalysis"
          tabKey="newsAndAnalysis"
          title={
            <span className={styles['tab-title-wrapper']}>
              <span>{t('newsAndAnalysis')}</span>
              <ResultBadge
                loading={newsLoading}
                searchedData={newsData}
                searchText={searchTXT}
              />
              {/* {res && text.length && !loading && res[2]?.length ? <span className="search-badge">{res[2].length}</span> : null} */}
            </span>
          }
          icon={<RssIcon size={14} />}
        >
          <ResultSection
            data={
              !newsData || searchTXT.length < 2
                ? []
                : newsData.map((x) => ({ ...x, icon: x.image }))
            }
            title={t('newsAndAnalysis')}
            type="newsAndAnalysis"
            loading={newsLoading}
            icon={<RssIcon />}
            // afterRedirect={afterRedirect}
            isComingSoon
          />
        </Tab>
      </Tabs>
    </div>
  );
};

export default ResultContainerMobile;
