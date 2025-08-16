import addresses from 'config/api/addresses';
import addMock from 'config/api/mockData/fundUserColumnGroup/add.json';
import deleteMock from 'config/api/mockData/fundUserColumnGroup/delete.json';
import list from 'config/api/mockData/fundUserColumnGroup/list.json';
import update from 'config/api/mockData/fundUserColumnGroup/update.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { TGroup } from 'modules/Shared/Models/Screener';
import type { NextApiRequest, NextApiResponse } from 'next';
const METHOD_NOT_ALLOWED = 405;
type ResponseType<M> = M extends 'get'
  ? TGroup[]
  : M extends 'post'
    ? string
    : M extends 'delete'
      ? boolean
      : M extends 'put'
        ? boolean
        : unknown;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<ResponseType<typeof req.method>>>
) {
  switch (req.method?.toLowerCase()) {
    case 'post':
      await handleRequest<string>({
        req,
        res,
        apiInfo: {
          url: addresses.fundUserColumnGroup,
          body: req.body,
          method: 'post',
        },
        mockData: addMock,
      });
      break;
    case 'get':
      await handleRequest<TGroup[]>({
        req,
        res,
        apiInfo: {
          url: addresses.fundUserColumnGroup,
        },
        mockData: list,
      });
      break;
    case 'delete':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: `${addresses.fundUserColumnGroup}?id=${req.query.id}`,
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
          url: addresses.fundUserColumnGroup,
          method: 'put',
          body: req.body,
        },
        mockData: update,
      });
      break;
    default:
      res.status(METHOD_NOT_ALLOWED).end(); // Method Not Allowed
      break;
  }
}
