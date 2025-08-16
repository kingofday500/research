import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockScreener/count.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<number>>
) {
  handleRequest<number>({
    req,
    res,
    apiInfo: {
      url: addresses.stockScreenerCount,
      method: 'post',
      body: req.body,
    },
    mockData,
  });
}
