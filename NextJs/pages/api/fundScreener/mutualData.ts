import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundScreener/mutualData.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TScreenerDataItem } from 'modules/Shared/Models/Screener';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TScreenerDataItem[]>>
) {
  await handleRequest<TScreenerDataItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.fundScreenerMutualData,
    },
    mockData,
  });
}
