import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import StockBaseInfoResponse from 'modules/Stock/Details/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StockBaseInfoResponse>>
) {
  await handleRequest<StockBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockDetailsBaseInfo}?isin=${req.query.isin}`,
    },
    mockData,
  });
}
