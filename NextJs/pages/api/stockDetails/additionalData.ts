// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/stockDetails/additionalData.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import { StockAdditionalData } from 'modules/Stock/Details/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<StockAdditionalData>>
) {
  await handleRequest<StockAdditionalData>({
    req,
    res,
    apiInfo: {
      url: `${addresses.stockAdditionalData}?isin=${convertToRealId(req?.query?.isin as string)}`,
    },
    mockData,
  });
}
