import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/notes/getById.json';
import success from 'config/api/mockData/notes/success.json';
import handleRequest from 'config/api/requestHandler2';
import { ListNote } from 'modules/MyNotes/Model';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  switch (req.method?.toLowerCase()) {
    case 'delete':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: `${addresses.note}/${req.query.id}`,
          method: 'delete',
        },
        mockData: success,
      });
      break;
    case 'put':
      await handleRequest<boolean>({
        req,
        res,
        apiInfo: {
          url: `${addresses.note}/${req.query.id}`,
          body: req.body,
          method: 'put',
        },
        mockData: success,
      });
      break;
    default:
      await handleRequest<ListNote>({
        req,
        res,
        apiInfo: {
          url: `${addresses.note}/${req.query.id}`,
        },
        mockData,
      });
      break;
  }
}
