import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/otherSharesByShareHolderCode.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TShareHolderCode } from 'modules/Stock/Details/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TShareHolderCode>>
) {
  await handleRequest<TShareHolderCode>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockDetailsOtherSharesByShareHolderCode}?code=${req.query.code}&isin=${req.query.isin}`,
    },
    mockData,
  });
}
