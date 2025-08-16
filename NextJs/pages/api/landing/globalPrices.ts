import addresses from 'config/api/addresses';
import globalPrices from 'config/api/mockData/landing/globalPrices.json';
import handleRequest from 'config/api/requestHandler2';
import { IGlobalPrices } from 'modules/Home2/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IGlobalPrices>>
) {
  await handleRequest<IGlobalPrices>({
    req,
    res,
    apiInfo: {
      url: encodeURI(
        `${addresses.landingGlobalPrices}?code=${req.query.code}&type=${req.query.type}`
      ),
    },
    mockData: globalPrices,
  });
}
