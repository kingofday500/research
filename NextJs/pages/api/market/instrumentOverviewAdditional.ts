import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/overview-instrument-additional.json';
import handleRequest from 'config/api/requestHandler2';
import { IOverViewStocksAdditional } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IOverViewStocksAdditional>>
) {
  await handleRequest<IOverViewStocksAdditional>({
    req,
    res,
    apiInfo: {
      url: addresses.marketInstrumentOverviewAdditional,
    },
    mockData,
  });
}
