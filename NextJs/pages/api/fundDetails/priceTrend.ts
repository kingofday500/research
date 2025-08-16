import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/priceTrendEtf.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { FundPriceTrendEntry } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundPriceTrendEntry[]>>
) {
  await handleRequest<FundPriceTrendEntry[]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsPriceTrend}?nationalCode=${convertToRealId(
        req.query.nationalCode as string
      )}&isEtf=${req.query.isEtf}`,
    },
    mockData,
  });
}
