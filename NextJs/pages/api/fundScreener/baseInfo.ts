import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundScreener/mutualBaseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  await handleRequest({
    req,
    res,
    apiInfo: {
      url: addresses.fundScreenerBaseInfo,
    },
    mockData,
  });
}
