import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/auth/cahtGoftino.json';
import handleRequest from 'config/api/requestHandler2';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<string>>
) {
  // Directly return the desired output
  // res.status(400).json({
  //   errorMessage: "ServerError",
  //   isSuccess: false,
  //   statusCode: 400
  // });

  // If you still want to call handleRequest for some reason, you can do it like this:
  /*
   */
  await handleRequest<string>({
    req,
    res,
    apiInfo: {
      url: `${addresses.chatRegister}?userId=${req.query.userId}`,
    },
    mockData,
  });
}
