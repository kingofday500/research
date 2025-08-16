import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/option/marketMap/todayPriceHistory.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<[string, number][]>>
) {
  await handleRequest<[string, number][]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.marketMapTodayClosingPriceHistory}?isin=${req.query.isin}`,
    },
    mockData,
  });
}
