import config from 'config';
import { apiMaskAddresses } from 'config/api/addresses';
import { navigateToFundCompare } from 'config/routes';
import { convertToPageUrl } from 'helpers/utils/string';
import dynamic from 'next/dynamic';
import { CSSProperties, ForwardRefExoticComponent } from 'react';
const Steps = dynamic(() => import('intro.js-react').then((mod) => mod.Steps), {
  ssr: false,
}) as ForwardRefExoticComponent<any>;
import useScreenerData from 'modules/Fund/Shared/Hooks/useScreenerData';
import { TFundScreenerBaseInfoResponse } from 'modules/Fund/Shared/Models';
import fundCompareTypes from 'modules/Fund/Shared/Models/compareTypes';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import Screener from 'modules/Shared/Components/Screener';
import useManegeAltImage from 'modules/Shared/Hooks/useManegeAltImage';
import { ScreenerTypeEnum } from 'modules/Shared/Models/Screener';
import { useRouter } from 'next/router';
import styles from 'public/styles/app/fund/mutual-screener.module.scss';
import introJsStyles from 'public/styles/app/shared/intro-js.module.scss';
import { useTranslation } from 'react-i18next';
import useIntroduction from '../hooks/useIntroduction';
const MutualScreener = ({
  data,
  suppressColumnVirtualisation,
  suppressRowVirtualisation,
  style,
}: {
  data: TFundScreenerBaseInfoResponse;
  style?: CSSProperties;
  suppressColumnVirtualisation?: boolean;
  suppressRowVirtualisation?: boolean;
}) => {
  const { t } = useTranslation();
  if (data.groups.length === 0) throw new Error('Empty response');
  const { loading, rows } = useScreenerData(
    apiMaskAddresses.fundScreenerMutualData,
    data.columns
  );
  const router = useRouter();
  const mangeAlt = useManegeAltImage('fund');
  const { steps, stepsRef, onBeforeChange, onExist } = useIntroduction({
    highlightClassNAme: introJsStyles.highlight,
    tooltipClassName: introJsStyles.tooltip,
  });
  return (
    <PageWrapper className={`page ${styles.mutualScreener}`} style={style}>
      <Screener
        type={ScreenerTypeEnum.mutualScreener}
        title={t('mutualFundScreener')}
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
          apiMaskAddresses.fundUserMutualScreenerStrategies
        }
        watchListApiAddress={apiMaskAddresses.fundUserMutualWatchList}
        userDataApiAddress={apiMaskAddresses.fundUserMutualScreener}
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
        suppressColumnVirtualisation={suppressColumnVirtualisation}
        suppressRowVirtualisation={suppressRowVirtualisation}
        isBot={data.isBot}
      />
      {!!steps && (
        <Steps
          ref={stepsRef}
          enabled={!!steps}
          steps={steps ?? []}
          initialStep={0}
          options={{
            nextLabel: t('next'),
            prevLabel: t('prev'),
            doneLabel: t('iUnderstand'),
            exitOnOverlayClick: false,
          }}
          onBeforeChange={onBeforeChange}
          onExit={onExist}
        />
      )}
    </PageWrapper>
  );
};
export default MutualScreener;
