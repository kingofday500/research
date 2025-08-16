// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/tradingView/search.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToQueryString } from 'helpers/utils/queryString';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ [key: string]: unknown }>
) {
  await handleRequest<{ [key: string]: unknown }>({
    req,
    res,
    apiInfo: {
      url: `${addresses.tradingviewSearch}${convertToQueryString(req.query)}`,
    },
    mockData,
  });
}
