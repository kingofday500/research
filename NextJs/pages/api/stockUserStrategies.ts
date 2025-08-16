import addresses from 'config/api/addresses';
import DeleteMock from 'config/api/mockData/stockUserStrategies/delete.json';
import GetMock from 'config/api/mockData/stockUserStrategies/get.json';
import PostMock from 'config/api/mockData/stockUserStrategies/post.json';
import handleRequest from 'config/api/requestHandler2';
import { TStrategy } from 'modules/Shared/Models/Screener';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  switch (req.method?.toLowerCase()) {
    case 'post':
      await handleRequest<number>({
        req,
        res,
        apiInfo: {
          url: addresses.stockUserStrategies,
          body: req.body,
          method: 'post',
        },
        mockData: PostMock,
      });
      break;
    case 'delete':
      await handleRequest<boolean>({
        apiInfo: {
          url: `${addresses.stockUserStrategies}/${req.query.id}`,
          method: 'delete',
        },
        req,
        res,
        mockData: DeleteMock,
      });
      break;
    default:
      await handleRequest<TStrategy[]>({
        req,
        res,
        apiInfo: {
          url: addresses.stockUserStrategies,
        },
        mockData: GetMock,
      });
      break;
  }
}
