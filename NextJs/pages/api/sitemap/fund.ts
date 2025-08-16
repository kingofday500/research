import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/sitemap/fund.json';
import handleRequest from 'config/api/requestHandler2';
import { Response, SitemapEntry } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<SitemapEntry[]>>
) {
  await handleRequest<SitemapEntry[]>({
    req,
    res,
    apiInfo: {
      url: addresses.sitemapFund,
    },
    mockData,
  });
}
