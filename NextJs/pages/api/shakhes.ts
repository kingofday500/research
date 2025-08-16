import addresses from 'config/api/addresses';
import monthIndexData from 'config/api/mockData/landing/monthIndex.json';
import yearIndexData from 'config/api/mockData/landing/yearIndex.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<[number, number | null]>>
) {
  await handleRequest<[number, number | null]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.shakhes}?market=${req.query.market}&range=${req.query.range}`,
    },
    mockData:
      (req.query.range as string) === '0' ? monthIndexData : yearIndexData,
  });
}
