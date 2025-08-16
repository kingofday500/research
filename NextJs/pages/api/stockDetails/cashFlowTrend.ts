import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/realCashFlowTrend.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import { StockReturnsEntry } from 'modules/Stock/Details/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StockReturnsEntry[]>>
) {
  await handleRequest<StockReturnsEntry[]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockDetailsIndividualCapital}?isin=${convertToRealId(req?.query?.isin as string)}`,
    },
    mockData,
  });
}
