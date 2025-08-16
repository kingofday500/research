import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundDetails/individualCapital.json';
import handleRequest from 'config/api/requestHandler2';
import { convertToRealId } from 'helpers/utils/queryString';
import { FundReturnsEntry } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<FundReturnsEntry[]>>
) {
  await handleRequest<FundReturnsEntry[]>({
    req,
    res,
    apiInfo: {
      url: `${addresses.fundDetailsIndividualCapital}?nationalCode=${convertToRealId(req.query.nationalCode as string)}`,
    },
    mockData,
  });
}
