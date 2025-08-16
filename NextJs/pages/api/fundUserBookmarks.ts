import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundUserBookmark/list.json';
import toggleMock from 'config/api/mockData/fundUserBookmark/toggle.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<string[]>>
) {
  if (req.method?.toLowerCase() === 'get') {
    await handleRequest<string[]>({
      req,
      res,
      apiInfo: {
        url: addresses.fundUserBookmarks,
      },
      mockData,
    });
  } else {
    await handleRequest<string[]>({
      req,
      res,
      apiInfo: {
        url: addresses.fundUserBookmarks,
        body: req.body,
        method: 'post',
      },
      mockData: toggleMock,
    });
  }
}
