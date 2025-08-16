import addreses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/symbol-positive-negative-counts.json';
import handleRequest from 'config/api/requestHandler2';
import { ISymbolPositiveNegatineCounts } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<ISymbolPositiveNegatineCounts[]>>
) {
  await handleRequest<ISymbolPositiveNegatineCounts[]>({
    req,
    res,
    apiInfo: {
      url: addreses.marketOptionSymbolPositiveNegativeCounts,
    },
    mockData,
  });
}
