import addresses from 'config/api/addresses';
import DeleteMock from 'config/api/mockData/fundUserMutualScreenerStrategies/delete.json';
import GetMock from 'config/api/mockData/fundUserMutualScreenerStrategies/get.json';
import PostMock from 'config/api/mockData/fundUserMutualScreenerStrategies/post.json';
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
          url: addresses.fundUserMutualScreenerStrategies,
          body: req.body,
          method: 'post',
        },
        mockData: PostMock,
      });
      break;
    case 'delete':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: `${addresses.fundUserMutualScreenerStrategies}/${req.query.id}`,
          method: 'delete',
        },
        mockData: DeleteMock,
      });
      break;
    default:
      await handleRequest<TStrategy[]>({
        req,
        res,
        apiInfo: {
          url: addresses.fundUserMutualScreenerStrategies,
        },
        mockData: GetMock,
      });
      break;
  }
}
