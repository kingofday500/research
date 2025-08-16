import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/optionScreener/data.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<unknown[][]>>
) {
  await handleRequest<unknown[][]>({
    req,
    res,
    apiInfo: {
      url: addresses.optionScreenerData,
    },
    mockData,
  });
}
