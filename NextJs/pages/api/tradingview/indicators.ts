import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/tradingview/indicators.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TradingViewIndicator } from 'modules/Stock/Details/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TradingViewIndicator[]>>
) {
  await handleRequest<TradingViewIndicator[]>({
    req,
    res,
    apiInfo: {
      url: addresses.tradingviewIndicators,
    },
    mockData,
  });
}
