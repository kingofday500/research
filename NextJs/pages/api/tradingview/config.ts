// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/tradingView/config.json';
import handleRequest from 'config/api/requestHandler2';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<unknown>
) {
  await handleRequest<unknown>({
    req,
    res,
    apiInfo: {
      url: addresses.tradingviewConfig,
    },
    mockData,
  });
}
