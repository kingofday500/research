import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundScreener/count.json';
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
      url: addresses.fundScreenerCount,
      method: 'post',
      body: req.body,
    },
    mockData,
  });
}
