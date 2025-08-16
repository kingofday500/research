// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockScreener/mainInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { StockScreenerMainInfo } from 'modules/Stock/Screener/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StockScreenerMainInfo>>
) {
  await handleRequest<StockScreenerMainInfo>({
    req,
    res,
    apiInfo: {
      url: addresses.stockScreenerMainInfo,
    },
    mockData,
  });
}
