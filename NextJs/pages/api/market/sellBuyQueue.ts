import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/sell-buy-queue.json';
import handleRequest from 'config/api/requestHandler2';
import { ISellBuyQueue } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<ISellBuyQueue[]>>
) {
  await handleRequest<ISellBuyQueue[]>({
    req,
    res,
    apiInfo: {
      url: addresses.marketSellBuyQueue,
    },
    mockData,
  });
}
