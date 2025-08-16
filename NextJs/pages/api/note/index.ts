import addresses from 'config/api/addresses';
import addMock from 'config/api/mockData/notes/add.json';
import list from 'config/api/mockData/notes/index.json';
import handleRequest from 'config/api/requestHandler2';
import { ListNote } from 'modules/MyNotes/Model';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  //   res.status(401).end();
  // return;
  switch (req.method?.toLowerCase()) {
    case 'post':
      await handleRequest<string>({
        req,
        res,
        apiInfo: {
          url: addresses.note,
          method: 'post',
          body: req.body,
        },
        mockData: addMock,
      });
      break;
    default:
      await handleRequest<ListNote[]>({
        req,
        res,
        apiInfo: {
          url: addresses.note,
        },
        mockData: list,
      });
      break;
  }
}
