import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/industry/details/return.json';
import handleRequest from 'config/api/requestHandler2';
import { Return } from 'modules/Industry/Details/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<Return>>
) {
  await handleRequest<Return>({
    req,
    res,
    apiInfo: {
      url: `${addresses.industryDetailsReturns}?isin=${req.query.isin}`,
    },
    mockData,
  });
}
