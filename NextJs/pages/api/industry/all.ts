import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/industry/search.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { IndustryItem } from 'modules/Shared/Models/Industry';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<IndustryItem[]>>
) {
  await handleRequest<IndustryItem[]>({
    req,
    res,
    apiInfo: {
      url: addresses.industrySearch,
    },
    mockData,
  });
}
