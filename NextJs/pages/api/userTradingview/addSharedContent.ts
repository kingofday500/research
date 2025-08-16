import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/userTradingView/addSharedContent.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<number>>
) {
  await handleRequest<number>({
    req,
    res,
    apiInfo: {
      url: addresses.userTradingviewAddShareContent,
      body: req.body,
      method: 'post',
    },
    mockData,
  });
}
