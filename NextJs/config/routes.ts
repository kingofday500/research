import { convertToQueryString } from 'helpers/utils/queryString';
import { CompareType } from 'modules/Fund/Compare/Models';
import { TFilterValue } from 'modules/Shared/Models/Screener';
import addreses from './api/addresses';

enum routes {
  home = '',
  marketOverview = 'market-overview',
  marketMap = 'tools/market-map',
  fundScreenerLanding = 'fund',
  fundScreenerBeginner = 'fund/beginner',
  fundScreenerStrategies = 'fund/strategies',
  fundScreenerAdvance = 'fund/advance',
  fundScreener = 'fund/screener',
  etfDetails = 'fund/etf',
  etfLeverageDetails = 'fund/etf/leverage',
  mutualFundDetails = 'fund/mutual',
  mutualLeverageFundDetails = 'fund/mutual/leverage',
  fundCompare = 'fund/compare',
  industryOverview = 'industry-overview',
  news = 'news',
  newsArchive = 'news/archive',
  login = 'login',
  marketInfo = 'market-info',
  stockDetails = 'stock',
  technicalTools = 'tools/technical-analysis',
  stockScreener = 'stock/screener',
  releaseNote = 'release-note',
  bestGold = 'fund/best/gold',
  bestFixedIncome = 'fund/best/fixed-income',
  myNotes = 'account/my-notes',
  analysis = 'analysis',
  analysisArchive = 'analysis/archive',
  industryDetails = 'industry',
  fundScreenerEtf = 'fund/etf-screener',
  optionDetails = 'option',
  optionScreener = 'option/screener',

}
export const navigateTo = Object.keys(routes).reduce(
  (acc, k) => ({
    ...acc,
    [k]: `/${routes[k as keyof typeof routes]}`,
  }),
  {}
) as { [k in keyof typeof routes]: string };
export const navigateToEtfDetail = ({
  nationalCode,
  name,
}: {
  nationalCode: string;
  name?: string;
}) => encodeURI(`${navigateTo.etfDetails}/${nationalCode}`);

export const navigateToMutualDetail = ({
  nationalCode,
  name,
}: {
  nationalCode: string;
  name?: string;
}) => encodeURI(`${navigateTo.mutualFundDetails}/${nationalCode}`);

export const navigateToStockDetails = ({
  isin,
  instrumentName,
}: {
  isin: string;
  instrumentName?: string;
}) => encodeURI(`${navigateTo.stockDetails}/${isin.toLocaleLowerCase()}`);
export const navigateToIndustryDetails = ({ isin }: { isin: string }) =>
  encodeURI(`${navigateTo.industryDetails}/${isin.toLocaleLowerCase()}`);
export const navigateToStockScreener = ({
  filters,
  sort,
  groupId,
  valueIsJson,
}: {
  filters?: { id: string; value: string | null }[];
  sort?: { type: 'asc' | 'desc'; id: number | undefined };
  valueIsJson?: boolean;
  groupId?: number;
}) => {
  let ids = filters?.map((x) => `id=${x.id.toString()}`).join('&');
  let values = filters
    ?.map(
      (x) =>
        `value=${valueIsJson ? encodeURI(x.value ?? '') : encodeURI(JSON.stringify(x.value))}`
    )
    .join('&');
  return `${navigateTo.stockScreener}?${ids}&${values}${sort ? `&sortColId=${sort.id}&sort=${sort.type}` : ''}${groupId ? `&groupId=${groupId}` : ''}`;
};

export const navigateToMarketInfo = ({
  object,
  category,
  fund_type,
  option_type,
  queue_type,
  col,
  sort,
}: {
  object: 'stocks' | 'fund' | 'industry'| 'option';
  category: string;
  fund_type?: string;
  option_type?: string;
  queue_type?: string;
  col?: string;
  sort?: string;
}) => {
  const queueType = queue_type ? `&queue_type=${queue_type}` : '',
    fundType = fund_type ? `&fund_type=${fund_type}` : '',
    optionType = option_type ? `&option_type=${option_type}` : '',
    column = col ? `&col=${col}` : '',
    sortMode = col ? `&sort=${sort}` : '',
    objectTab = `object=${object}`,
    categoryTab = `&category=${category}`;
  return encodeURI(
    `${navigateTo.marketInfo}?${objectTab}${categoryTab}${optionType}${fundType}${queueType}${column}${sortMode}`
  );
};
export const navigateToTechnicalAnalysis = (symbol: string) =>
  encodeURI(`${navigateTo.technicalTools}?symbol=${symbol}`);
export const navigateToFundScreener = ({
  filters,
  sort,
  strategyId,
  valueIsJson,
  groupId,
  isEtfScreener
}: {
  filters?: { id: string; value: string | null }[];
  sort?: { type: 'asc' | 'desc'; id: string };
  strategyId?: number;
  valueIsJson?: boolean;
  groupId?: number;
  isEtfScreener?: boolean
}) => {
  let ids = filters?.map((x) => `id=${x.id.toString()}`).join('&');
  let values = filters
    ?.map(
      (x) =>
        `value=${valueIsJson ? encodeURI(x.value ?? '') : encodeURI(JSON.stringify(x.value))}`
    )
    .join('&');
  return `${isEtfScreener ? navigateTo.fundScreenerEtf : navigateTo.fundScreener}?${strategyId ? `strategy=${strategyId}&` : ''}${ids}&${values}${sort ? `&sortColId=${sort.id}&sort=${sort.type}` : ''}${groupId ? `&groupId=${groupId}` : ''}`;
};
export const navigateToFundCompare = (
  type: CompareType | string,
  nationalCodes: string[]
) =>
  encodeURI(
    `${navigateTo.fundCompare}?type=${type}&${nationalCodes.map((nc) => `nationalCode=${nc}`).join('&')}`
  );

export const navigateToNewsArchive = ({
  categoryId,
  subCategoryId,
  instrument,
  industry,
}: {
  categoryId: number;
  subCategoryId: number;
  instrument?: string;
  industry?: string;
}) =>
  encodeURI(
    `${navigateTo.newsArchive}${convertToQueryString({
      categoryId,
      subCategoryId,
      instrument,
      industry,
    })}`
  );
export const navigateToAnalysisArchive = ({
  categoryId,
  subCategoryId,
  instrument,
  industry,
}: {
  categoryId: number;
  subCategoryId: number;
  instrument?: string;
  industry?: string;
}) =>
  encodeURI(
    `${navigateTo.analysisArchive}${convertToQueryString({
      categoryId,
      subCategoryId,
      instrument,
      industry,
    })}`
  );
export const navigateToNewsDetails = ({ id }: { id: string }) =>
  encodeURI(`${navigateTo.news}/${id}`);
export const navigateToMarketOverview = ({
  marketTab,
  scrollTo,
}: {
  marketTab: string;
  scrollTo?: string;
}) =>
  encodeURI(
    `${navigateTo.marketOverview}?object=${marketTab}${scrollTo ? `&scrollTo=${scrollTo}` : ''}`
  );

export const navigateToMarketMap = ({
  heatmap,
  bubble,
  filters,
}: {
  heatmap?: {
    size: string;
    showCase: string;
    includeLastPrice: boolean;
  };
  bubble?: {
    size: string;
    x: string;
    y: string;
  };
  filters?: TFilterValue[];
}) => {
  let ids: string[] = [];
  let values: string[] = [];
  if (filters) {
    for (let obj of filters) {
      ids.push(obj.columnId.toString());
      let v = obj.value ?? '';
      v = JSON.stringify(obj.value);
      values.push(v);
    }
  }
  let perModeQS = '';
  if (heatmap) {
    perModeQS = `mode=heatmap&size=${heatmap.size}&showCase=${heatmap.showCase}&includeLastPrice=${heatmap.includeLastPrice ? 'true' : 'false'}`;
  } else if (bubble) {
    perModeQS = `mode=bubble&size=${bubble.size}&x=${bubble.x}&y=${bubble.y}`;
  }
  let idsQ = ids.map((x) => `id=${x.toString()}`).join('&');
  let valuesQ = values.map((x) => `value=${encodeURIComponent(x)}`).join('&');
  return `${navigateTo.marketMap}?${perModeQS ? `${perModeQS}&` : ''}${idsQ}&${valuesQ}`;
};
export const navigateToPostDetails = ({
  id,
  baseUrl,
}: {
  id: string;
  baseUrl: string;
}) => encodeURI(`${baseUrl}/${id}`);
// export const navigateToSignIn = () => {
//   const outerServerUrl = process.env
//     .NEXT_PUBLIC_OUTER_NEXT_SERVER_URL as string;
//   const origin = window.location.href;
//   const encodedOrigin = encodeURIComponent(origin);
//   const loginUrl = `${outerServerUrl}/login?returnUrl=${encodedOrigin}`;
//   // window.open(
//   //   `/api${addreses.authSignIn}?returnUrl=${encodeURIComponent(loginUrl)}`,
//   //   '_self'
//   // );
//   window.open(
//     `${addreses.authSignIn}?returnUrl=${encodeURIComponent(loginUrl)}`,
//     '_self'
//   );
// };

export const navigateToSignIn = () => {
  const origin = window.location.href;
  const baseUrl = new URL(origin).origin;
  const encodedOrigin = encodeURIComponent(origin);
  const loginUrl = `${baseUrl}/login?returnUrl=${encodedOrigin}`;
  // window.open(
  //   `/api${addreses.authSignIn}?returnUrl=${encodeURIComponent(loginUrl)}`,
  //   '_self'
  // );
  window.open(
    `/api${addreses.authSignIn}?returnUrl=${encodeURIComponent(loginUrl)}`,
    '_self'
  );
};

export const navigateToOptionDetails = ({
  isin,
}: {
  isin: string;
}) => encodeURI(`${navigateTo.optionDetails}/${isin.toLocaleLowerCase()}`);
export default routes;
