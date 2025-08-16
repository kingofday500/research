import addresses from 'config/api/addresses';
import handleRequest from 'config/api/requestHandler2';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await handleRequest<string>({
    req,
    res,
    apiInfo: {
      url: addresses.tradingviewTime,
    },
    mockData: '1704634427',
  });
}
