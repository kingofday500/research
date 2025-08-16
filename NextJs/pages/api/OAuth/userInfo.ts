import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/auth/userInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TUserInfoResponse } from 'modules/Shared/Models/Auth';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TUserInfoResponse>>
) {
  // res.status(401).end();
  // return;
  await handleRequest<TUserInfoResponse>({
    req,
    res,
    apiInfo: {
      url: addresses.authUserInfo,
    },
    mockData,
  });
}
