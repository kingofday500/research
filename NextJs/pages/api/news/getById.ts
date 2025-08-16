// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/news/newsDetails.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TPostDetails } from 'modules/Shared/Models/Posts';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TPostDetails>>
) {
  await handleRequest<TPostDetails>({
    req,
    res,
    apiInfo: {
      url: `${addresses.newsDetails}?id=${req.query.id}`,
    },
    mockData,
  });
}
