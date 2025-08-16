import addresses from 'config/api/addresses';
import { TMarketInfoOptionItem } from 'modules/MarketInfo/models';
import { NextApiRequest, NextApiResponse } from 'next';
import { Response } from 'modules/Shared/Models';
import handleRequest from 'config/api/requestHandler2';
import mockData from 'config/api/mockData/market/info-option.json';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TMarketInfoOptionItem[]>>
) {
  await handleRequest<TMarketInfoOptionItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.marketOptionInfo,
    },
    mockData,
  });
}
