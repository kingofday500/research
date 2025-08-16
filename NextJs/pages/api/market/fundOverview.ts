import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/fund.json';
import handleRequest from 'config/api/requestHandler2';
import { TOverViewFunds } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TOverViewFunds>>
) {
  await handleRequest<TOverViewFunds>({
    req,
    res,
    apiInfo: {
      url: addresses.marketFund,
    },
    mockData,
  });
}
