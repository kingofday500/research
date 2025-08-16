import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stock/search.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TStockItemSearch } from 'modules/Shared/Models/Stock';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TStockItemSearch[]>>
) {
  await handleRequest<TStockItemSearch[]>({
    req,
    res,
    apiInfo: {
      url: addresses.stockSearch,
    },
    mockData,
  });
}
