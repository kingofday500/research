import addresses from 'config/api/addresses';
import DeleteMock from 'config/api/mockData/optionUserScreenerStrategies/delete.json';
import GetMock from 'config/api/mockData/optionUserScreenerStrategies/get.json';
import PostMock from 'config/api/mockData/optionUserScreenerStrategies/post.json';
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
          url: addresses.optionUserScreenerStrategies,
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
          url: `${addresses.optionUserScreenerStrategies}/${req.query.id}`,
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
          url: addresses.optionUserScreenerStrategies,
        },
        mockData: GetMock,
      });
      break;
  }
}
