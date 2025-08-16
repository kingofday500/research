import { apiAxios } from 'config/api';
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/return.json';
import handleRequest from 'config/api/requestHandler';
import { Response } from 'modules/Shared/Models';
import { Return } from 'modules/Stock/Details/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<Return>>
) {
  await handleRequest<Return>(
    req,
    res,
    async () =>
      await apiAxios.get(
        `${addresses.stockDetailsReturns}?isin=${req.query.isin}`
      ),
    mockData
  );
}
