import addresses from 'config/api/addresses';
import PostMock from 'config/api/mockData/marketMapUser/post.json';
import GetMock from 'config/api/mockData/marketMapUser/get.json';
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
          url: addresses.marketMapUser,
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
          url: `${addresses.marketMapUser}/${req.query.id}`,
          method: 'delete',
        },
        //mockData: DeleteMock,
      });
      break;
    default:
      await handleRequest<TStrategy[]>({
        req,
        res,
        apiInfo: {
          url: addresses.marketMapUser,
        },
        mockData: GetMock,
      });
      break;
  }
}
