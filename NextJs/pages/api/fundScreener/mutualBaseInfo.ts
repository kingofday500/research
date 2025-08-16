import addresses from 'config/api/addresses';
import mockData from 'config/api/mockData/fundScreener/mutualBaseInfo.json';
import handleRequest from 'config/api/requestHandler2';
import { TFundScreenerBaseInfoResponse } from 'modules/Fund/Shared/Models';
import { Response } from 'modules/Shared/Models';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response<TFundScreenerBaseInfoResponse>>
) {
  await handleRequest<TFundScreenerBaseInfoResponse>({
    req,
    res,
    apiInfo: {
      url: addresses.fundScreenerMutualBaseInfo,
    },
    mockData,
  });
}
