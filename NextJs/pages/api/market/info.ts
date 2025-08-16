// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import handleRequest from 'config/api/requestHandler2';
import {
  TMarketInfoFundItem,
  TMarketInfoSymbolItem,
} from 'modules/MarketInfo/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<
    Response<TMarketInfoSymbolItem[] | TMarketInfoFundItem[]>
  >
) {
  await handleRequest<TMarketInfoSymbolItem[] | TMarketInfoFundItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.marketInfo,
    },
  });
}
