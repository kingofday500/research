import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/landing/bourseIndex2.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<string[]>>
) {
  await handleRequest<string[]>({
    req,
    res,
    apiInfo: { url: addresses.landingBourseIndex2 },
    mockData,
  });
}
