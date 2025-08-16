import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/industry/details/indicators.json';
import handleRequest from 'config/api/requestHandler2';
import { TechnicalIndicatorResponse } from 'modules/Industry/Details/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TechnicalIndicatorResponse>>
) {
  await handleRequest<TechnicalIndicatorResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.industryDetailsIndicators}?isin=${req.query.isin}&from=${req.query.from}`,
    },
    mockData,
  });
}
