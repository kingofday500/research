// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/market/instrument.json';
import handleRequest from 'config/api/requestHandler2';
import { TOverViewStocks } from 'modules/MarketOverview/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TOverViewStocks>>
) {
  await handleRequest<TOverViewStocks>({
    req,
    res,
    apiInfo: {
      url: addresses.marketInstrument,
    },
    mockData,
  });
}
