import addresses from 'config/api/addresses';
import listMock from 'config/api/mockData/stockUserBookmarks/list.json';
import toggleMock from 'config/api/mockData/stockUserBookmarks/toggle.json';
import handleRequest from 'config/api/requestHandler2';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method?.toLowerCase() === 'get') {
    await handleRequest<string[]>({
      req,
      res,
      apiInfo: {
        url: addresses.stockUserBookmarks,
      },
      mockData: listMock,
    });
  } else {
    await handleRequest<boolean>({
      req,
      res,
      apiInfo: {
        url: addresses.stockUserBookmarks,
        body: req.body,
        method: 'post',
      },
      mockData: toggleMock,
    });
  }
}
