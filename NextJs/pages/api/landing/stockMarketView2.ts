import addresses from 'config/api/addresses';
import MockData from 'config/api/mockData/landing/stockMarketOverview2.json';
import handleRequest from 'config/api/requestHandler2';
import { TStockMarketView } from 'modules/Home2/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TStockMarketView[]>>
) {
  await handleRequest<TStockMarketView[]>({
    req,
    res,
    apiInfo: {
      url: addresses.landingStockMarketView2,
    },
    mockData: MockData,
  });
}
