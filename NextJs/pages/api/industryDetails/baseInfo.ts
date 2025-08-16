// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/industry/details/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { TIndustryDetailsBaseInfoResponse } from 'modules/Industry/Details/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TIndustryDetailsBaseInfoResponse>>
) {
  await handleRequest<TIndustryDetailsBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.industryDetails}?isin=${req.query.isin}`,
    },
    mockData,
  });
}
