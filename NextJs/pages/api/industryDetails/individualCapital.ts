import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/industry/details/realCashFlowTrend.json';
import handleRequest from 'config/api/requestHandler2';
import { IndustryReturnsEntry } from 'modules/Industry/Details/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IndustryReturnsEntry[]>>
) {
  await handleRequest<IndustryReturnsEntry[]>({
    req,
    res,
    apiInfo: {
      url: addresses.industryDetailsIndividualCapital,
    },
    mockData,
  });
}
