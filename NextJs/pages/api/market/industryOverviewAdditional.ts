import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/overview-industry-additional.json';
import handleRequest from 'config/api/requestHandler2';
import { IOverViewIndustryAdditonal } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IOverViewIndustryAdditonal>>
) {
  await handleRequest<IOverViewIndustryAdditonal>({
    req,
    res,
    apiInfo: { url: addresses.marketIndustryOverviewAdditional },
    mockData,
  });
}
