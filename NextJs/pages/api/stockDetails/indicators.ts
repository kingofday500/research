import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/indicators.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TechnicalIndicatorResponse } from 'modules/Stock/Details/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TechnicalIndicatorResponse>>
) {
  await handleRequest<TechnicalIndicatorResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockDetailsIndicators}?isin=${req.query.isin}&from=${req.query.from}`,
    },
    mockData,
  });
}
