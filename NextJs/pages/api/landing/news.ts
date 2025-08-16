import addresses from 'config/api/addresses';
import newsMockData from 'config/api/mockData/landing/news.json';
import handleRequest from 'config/api/requestHandler2';
import { TNewsHomeSection } from 'modules/Home2/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TNewsHomeSection[]>>
) {
  await handleRequest<TNewsHomeSection[]>({
    req,
    res,
    apiInfo: {
      url: addresses.landingNews,
    },
    mockData: newsMockData,
  });
}
