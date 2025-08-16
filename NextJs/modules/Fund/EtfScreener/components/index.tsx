import config from 'config';
import { apiMaskAddresses } from 'config/api/addresses';
import { navigateToFundCompare } from 'config/routes';
import { convertToPageUrl } from 'helpers/utils/string';
import useScreenerData from 'modules/Fund/Shared/Hooks/useScreenerData';
import { TFundScreenerBaseInfoResponse } from 'modules/Fund/Shared/Models';
import fundCompareTypes from 'modules/Fund/Shared/Models/compareTypes';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import Screener from 'modules/Shared/Components/Screener';
import SymbolLiveDataContext from 'modules/Shared/Context/SymbolLiveDataContext/ContextProvider';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import useSocketRoom from 'modules/Shared/Hooks/useSocketRoom';
import { ScreenerTypeEnum } from 'modules/Shared/Models/Screener';
import { rooms } from 'modules/Shared/Models/WebSocket';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/fund/etf-screener.module.scss';
import { useTranslation } from 'react-i18next';
const EtfScreener = ({ data }: { data: TFundScreenerBaseInfoResponse }) => {
  const { t } = useTranslation();
  const router = useRouter();
  const mangeAlt = useManegeAltImage('fund');
  useSocketRoom(rooms.closeAndLastPrice);
  const { loading, rows } = useScreenerData(
    apiMaskAddresses.fundScreenerEtfData,
    data.columns
  );
  return (
    <PageWrapper className={`page ${styles.etfScreener}`}>
      <SymbolLiveDataContext>
        <Screener
          type={ScreenerTypeEnum.etfScreener}
          title={t('etfFundScreener')}
          columns={data.columns}
          groups={data.groups.map((x) => ({
            ...x,
            defaultColumnGroupId: x.id,
          }))}
          loadingRows={loading}
          rows={rows}
          topFilters={data.typeFilter}
          rowKey="NationalCode"
          userStrategiesApiAddress={
            apiMaskAddresses.fundUserEtfScreenerStrategies
          }
          watchListApiAddress={apiMaskAddresses.fundUserEtfWatchList}
          userDataApiAddress={apiMaskAddresses.fundUserEtfScreener}
          strategies={data.strategies}
          categories={data.categories}
          iconAltPrefix={t('fund')}
          ignoreSecondTextInSearch={true}
          groupedByColumnName="BelongToAgah"
          compareInfo={{
            rowSelectLimit: 5,
            compareTypes: fundCompareTypes,
            avatarInfo: (item) => {
              const label = item[config.fundscreenerColumns.name];
              const href = item[config.fundscreenerColumns.pageUrl];
              return {
                src: item[config.fundscreenerColumns.icon],
                href: convertToPageUrl(href),
                label,
                alt: mangeAlt(
                  item[config.fundscreenerColumns.nickName],
                  item[config.fundscreenerColumns.name]
                ),
              };
            },
            onSelectType: (type, items) => {
              router.push(
                navigateToFundCompare(
                  type,
                  items.map((x) => x[config.fundscreenerColumns.nationalCode])
                )
              );
            },
          }}
          isBot={data.isBot}
        />
      </SymbolLiveDataContext>
    </PageWrapper>
  );
};
export default EtfScreener;
