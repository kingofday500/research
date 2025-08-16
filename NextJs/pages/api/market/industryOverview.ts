// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/overview-industry.json';
import handleRequest from 'config/api/requestHandler2';
import { TOverViewIndustry } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TOverViewIndustry>>
) {
  await handleRequest<TOverViewIndustry>({
    req,
    res,
    apiInfo: { url: addresses.marketIndustry },
    mockData,
  });
}
