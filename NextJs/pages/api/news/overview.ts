// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import { apiAxios } from 'config/api';
import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/news/newsOverview.json';
import handleRequest from 'config/api/requestHandler';
import NewsResponse from 'modules/News/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<NewsResponse>>
) {
  await handleRequest<NewsResponse>(
    req,
    res,
    async () => await apiAxios.get(addresses.newsOverview),
    mockData
  );
}
