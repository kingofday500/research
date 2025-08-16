import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fund/search.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TFundSearch } from 'modules/Shared/Models/Fund';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TFundSearch[]>>
) {
  await handleRequest<TFundSearch[]>({
    req,
    res,
    apiInfo: {
      url: addresses.fundSearch,
    },
    mockData,
  });
}
