import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundScreener/beginner.json';
import handleRequest from 'config/api/requestHandler2';
import BeginnerResponse from 'modules/Fund/Beginner/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<BeginnerResponse>>
) {
  await handleRequest<BeginnerResponse>({
    req,
    res,
    apiInfo: {
      url: addresses.fundScreenerBeginner,
    },
    mockData,
  });
}
