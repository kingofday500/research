import addresses from 'config/api/addresses';
import list from 'config/api/mockData/stockUserColumnGroup/list.json';
import {
  default as deleteMock,
  default as update,
} from 'config/api/mockData/stockUserColumnGroup/update.json';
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
          url: addresses.stockUserColumnGroup,
          method: 'post',
          body: req.body,
        },
        mockData: {
          isSuccess: '47d50e6d-564d-4691-acfc-73e5c09f9e94',
          data: 470,
          errorMessage: '',
        },
      });
      break;
    case 'delete':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: `${addresses.stockUserColumnGroup}?id=${req.query.id}`,
          method: 'delete',
        },
        mockData: deleteMock,
      });
    case 'put':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: addresses.stockUserColumnGroup,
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
          url: addresses.stockUserColumnGroup,
        },
        mockData: list,
      });
      break;
  }
}
