import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/tradeHistorical.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToQueryStrins } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import { StockItem } from 'modules/Shared/Models/Stock';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StockItem[]>>
) {
  await handleRequest<StockItem[]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockTradeHistory}?${convertToQueryStrins(req.query)}`,
    },
    mockData,
  });
}
