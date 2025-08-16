import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';
const REDIRECT_STATUS = 302;
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<boolean>>
) {
  res.status(REDIRECT_STATUS).end();
  // await handleRequest<boolean>({
  //   req,
  //   res,
  //   apiInfo: {
  //     url: addresses.logout,
  //     method: 'post',
  //   },
  //   mockData,
  // });
}
