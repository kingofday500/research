import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/news/archiveBaseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TArchiveBaseInfo } from 'modules/Shared/Models/Posts';
// import { ContentsArchiveBaseInfo } from 'modules/Shared/Models/Posts';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TArchiveBaseInfo>>
) {
  await handleRequest<TArchiveBaseInfo>({
    req,
    res,
    apiInfo: {
      url: `${addresses.newsArchiveBaseInfo}?subCategoryId=${req.query.subCategoryId}`,
    },
    mockData,
  });
}
