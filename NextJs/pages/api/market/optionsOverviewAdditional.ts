import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/options-overview-additional.json';
import handleRequest from 'config/api/requestHandler2';
import { IMarketOptionsOverviewAdditional } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IMarketOptionsOverviewAdditional>>
) {
  await handleRequest<IMarketOptionsOverviewAdditional>({
    req,
    res,
    apiInfo: {
      url: addresses.marketInstrumentOptionsOverviewAdditional,
    },
    mockData,
  });
}
