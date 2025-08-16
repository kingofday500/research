import PageWrapper from 'modules/Shared/Components/PageWrapper';
import { Screener } from 'modules/Shared/Components/Screener2';
import {
  ScreenerTypeEnum,
  TScreenerBaseInfoResponse,
} from 'modules/Shared/Models/Screener2';
import styles from 'public/styles/app/option/screener.module.scss';
import useData from '../Hooks/useData';
import addresses from 'config/api/addresses';
import { useTranslation } from 'react-i18next';
const OptionsScreener = ({ data }: { data: TScreenerBaseInfoResponse }) => {
  const { loading, rows } = useData(addresses.optionScreenerData, data.columns);
  const { t } = useTranslation();
  return (
    <PageWrapper className={`page ${styles.etfScreener}`}>
      <Screener
        type={ScreenerTypeEnum.optionScreener}
        title={t('optionScreener')}
        columns={data.columns}
        columnsInfo={data.columnsInfo}
        filtersInfo={data.filtersInfo}
        groups={data.groups.map((x) => ({
          ...x,
          defaultColumnGroupId: x.id,
        }))}
        loadingRows={loading}
        rows={rows}
        topFilters={data.typeFilter}
        rowKey="OptionIsin"
        userStrategiesApiAddress={addresses.optionUserScreenerStrategies}
        watchListApiAddress={addresses.optionUserWatchList}
        userDataApiAddress={addresses.optionUserSceener}
        strategies={data.strategies}
        categories={data.categories}
        iconAltPrefix={t('fund')}
        ignoreSecondTextInSearch={true}
        isBot={data.isBot}
      />
    </PageWrapper>
  );
};
export default OptionsScreener;
