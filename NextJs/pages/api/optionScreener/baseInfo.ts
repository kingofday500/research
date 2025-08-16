// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/optionScreener/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TScreenerBaseInfoResponse } from 'modules/Shared/Models/Screener2';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TScreenerBaseInfoResponse>>
) {
  await handleRequest<TScreenerBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: addresses.optionScreenerBaseInfo,
    },
    mockData,
  });
}
