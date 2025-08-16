// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/tradeValues.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<[number, number, number][]>>
) {
  await handleRequest<[number, number, number][]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsTradeValue}?nationalCode=${convertToRealId(
        req.query.nationalCode as string
      )}`,
    },
    mockData,
  });
}
