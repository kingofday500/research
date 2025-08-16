import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundUserMutualScreener.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TUserData } from 'modules/Shared/Models/Screener';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TUserData>>
) {
  await handleRequest<TUserData>({
    req,
    res,
    apiInfo: {
      url: addresses.fundUserMutualScreener,
    },
    mockData,
  });
}
