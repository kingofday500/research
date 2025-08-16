import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/info-industry.json';
import handleRequest from 'config/api/requestHandler2';
import { TMarketInfoIndutryItem } from 'modules/MarketInfo/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TMarketInfoIndutryItem[]>>
) {
  await handleRequest<TMarketInfoIndutryItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.marketIndustryInfo,
    },
    mockData,
  });
}
