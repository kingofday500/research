import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/releaseNote/ReleaseNote.json';
import handleRequest from 'config/api/requestHandler2';
import ReleaseNoteResponse from 'modules/ReleaseNote/models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<ReleaseNoteResponse>>
) {
  await handleRequest<ReleaseNoteResponse>({
    req,
    res,
    apiInfo: {
      url: addresses.releaseNoteList,
    },
    mockData,
  });
}
