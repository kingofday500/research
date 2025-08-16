import addresses from 'config/api/addresses';
import addMock from 'config/api/mockData/optionUserWatchList/add.json';
import deleteMock from 'config/api/mockData/optionUserWatchList/delete.json';
import list from 'config/api/mockData/optionUserWatchList/list.json';
import update from 'config/api/mockData/optionUserWatchList/update.json';
import handleRequest from 'config/api/requestHandler2';
import { TGroup } from 'modules/Shared/Models/Screener';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  switch (req.method?.toLowerCase()) {
    case 'post':
      await handleRequest<string>({
        req,
        res,
        apiInfo: {
          url: addresses.fundUserMutualWatchList,
          body: req.body,
          method: 'post',
        },
        mockData: addMock,
      });
      break;
    case 'delete':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: `${addresses.fundUserMutualWatchList}?id=${req.query.id}`,
          method: 'delete',
        },
        mockData: deleteMock,
      });
      break;
    case 'put':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: addresses.fundUserMutualWatchList,
          method: 'put',
          body: req.body,
        },
        mockData: update,
      });

      break;
    default:
      await handleRequest<TGroup[]>({
        req,
        res,
        apiInfo: {
          url: addresses.fundUserMutualWatchList,
        },
        mockData: list,
      });
      break;
  }
}
