// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockScreener/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { StockScreenerBaseInfo } from 'modules/Stock/Screener/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StockScreenerBaseInfo>>
) {
  await handleRequest<StockScreenerBaseInfo>({
    req,
    res,
    apiInfo: {
      url: addresses.stockScreenerBaseInfo,
    },
    mockData,
  });
}
