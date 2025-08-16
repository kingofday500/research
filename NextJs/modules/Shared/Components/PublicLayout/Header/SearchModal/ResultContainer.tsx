import ArchiveIcon from 'modules/Shared/Components/Icons/ArchiveIcon';
import BarChartIcon from 'modules/Shared/Components/Icons/BarChartIcon';
import LayersIcon from 'modules/Shared/Components/Icons/LayersIcon';
import SettingIcon from 'modules/Shared/Components/Icons/SettingIcon';
import StatusUpIcon from 'modules/Shared/Components/Icons/StatusUpIcon';
import ResultSection, {
  Data,
} from 'modules/Shared/Components/PublicLayout/Header/SearchModal/ResultSection';
import useSearchedFundData from 'modules/Shared/Hooks/useSearchedFundData';
import useSearchedIndustryData from 'modules/Shared/Hooks/useSearchedIndustryData';
import useSearchedOptionData from 'modules/Shared/Hooks/useSearchedOptionData';
import useSearchedStockData from 'modules/Shared/Hooks/useSearchedStockData';
import styles from 'public/styles/app/public-layout/header/search-modal.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import sharedContext from '../../../../Context/index';

interface Props {
  searchTXT: string;
  newsData: Data[];
  newsLoading: boolean;
}

const ResultContainer = ({ searchTXT, newsLoading, newsData }: Props) => {
  const sharedCtx = useContext(sharedContext);
  const { t } = useTranslation();
  const searchedFundData = useSearchedFundData(searchTXT, sharedCtx.funds.data);

  const searchedStockData = useSearchedStockData(
    searchTXT,
    sharedCtx.stocks.data
  );
  
  const searchedIndustryData = useSearchedIndustryData(
    searchTXT,
    sharedCtx.industry.data
  );
  
  const searchedOptionData = useSearchedOptionData(
    searchTXT,
    sharedCtx.option.data
  );

  return (
    <div className={styles['result']}>
      <ResultSection
        data={searchedStockData ?? []}
        title={t('stocks')}
        type="stock"
        loading={sharedCtx.stocks.loading}
        icon={<LayersIcon />}
      />

      <ResultSection
        data={searchedFundData ?? []}
        title={t('fund')}
        type="fund"
        loading={sharedCtx.funds.loading}
        icon={<ArchiveIcon />}
      />

      <ResultSection
        data={searchedIndustryData ?? []}
        title={t('industry')}
        type="industry"
        loading={sharedCtx.industry.loading}
        icon={<SettingIcon />}
      />

      <ResultSection
        data={searchedOptionData ?? []}
        title={t('option')}
        type="option"
        loading={sharedCtx.option.loading}
        icon={<StatusUpIcon />}
      />

      <ResultSection
        // data={!res || text.length < 2 ? [] ?? [] : res[3]}
        data={[]}
        title={t('newsAndAnalysis')}
        type="newsAndAnalysis"
        loading={false}
        icon={<BarChartIcon />}
        isComingSoon
      />
    </div>
  );
};

export default ResultContainer;
