import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fund/baseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TFundLanding } from 'modules/Shared/Models/Fund';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TFundLanding>>
) {
  await handleRequest<TFundLanding>({
    req,
    res,
    apiInfo: {
      url: addresses.fundLanding,
    },
    mockData,
  });
}
