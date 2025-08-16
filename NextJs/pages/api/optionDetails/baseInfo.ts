import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/optionDetails/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import TOptionBaseInfoResponse from 'modules/Option/Details/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TOptionBaseInfoResponse>>
) {
  await handleRequest<TOptionBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: `${addresses.optionScreenerData}?isin=${req.query.isin}`,
    },
    mockData,
  });
}
