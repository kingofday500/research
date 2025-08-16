import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/settings.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import { ILayoutData } from 'modules/Shared/Models/Settings2';
// import { ContentsArchiveBaseInfo } from 'modules/Shared/Models/Posts';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<ILayoutData>>
) {
  await handleRequest<ILayoutData>({
    req,
    res,
    apiInfo: {
      url: addresses.settings,
    },
    mockData,
  });
}
