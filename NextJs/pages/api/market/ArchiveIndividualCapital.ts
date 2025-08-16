import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/archive-individual-capital.json';
import handleRequest from 'config/api/requestHandler2';
import { TMarketInfoFundItem } from 'modules/MarketInfo/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TMarketInfoFundItem[]>>
) {
  await handleRequest<TMarketInfoFundItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.marketArchiveIndividualCapital,
    },
    mockData,
  });
}
